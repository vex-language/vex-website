// Command playground exposes the Vex compiler front end to the browser as
// WebAssembly: checking a program and translating it to C, without a server.
package main

import (
	"errors"
	"fmt"
	"strings"
	"syscall/js"
	"testing/fstest"

	"github.com/vex-language/vex-lang/compiler/codegen"
	"github.com/vex-language/vex-lang/compiler/diag"
	"github.com/vex-language/vex-lang/compiler/modules"
	"github.com/vex-language/vex-lang/compiler/types"
)

// The compiler version, set at build time with -ldflags "-X main.version=...".
var version = "dev"

const fileName = "main.vx"

// Compiles [src] as a single-file program. Returns the generated C when
// [emit] is set, and the diagnostics as the command line prints them.
func compile(src string, emit bool) (ok bool, c string, messages string) {
	var out strings.Builder
	fsys := fstest.MapFS{fileName: {Data: []byte(src)}}
	prog, err := modules.LoadFS(fsys, fileName, fileName, false)
	if prog != nil {
		for _, d := range prog.Warnings() {
			out.WriteString(diag.Format(nil, d, false) + "\n")
		}
	}
	if err == nil {
		var info *types.Info
		if info, err = types.CheckProgram(prog); err == nil {
			if emit {
				c = codegen.Generate(info, fileName)
			}
			return true, c, out.String()
		}
	}
	var list diag.List
	if !errors.As(err, &list) {
		fmt.Fprintf(&out, "vex: %v\n", err)
		return false, "", out.String()
	}
	list.Sort()
	for i, d := range list {
		if i > 0 {
			out.WriteString("\n")
		}
		out.WriteString(diag.Format(nil, d, false))
	}
	if len(list) > 1 {
		fmt.Fprintf(&out, "\n%d errors\n", len(list))
	}
	return false, "", out.String()
}

func result(ok bool, c, messages string) map[string]any {
	return map[string]any{"ok": ok, "c": c, "messages": messages}
}

func main() {
	js.Global().Set("vex", js.ValueOf(map[string]any{
		"version": version,
		"check": js.FuncOf(func(_ js.Value, args []js.Value) any {
			ok, _, msg := compile(args[0].String(), false)
			return result(ok, "", msg)
		}),
		"emitC": js.FuncOf(func(_ js.Value, args []js.Value) any {
			return result(compile(args[0].String(), true))
		}),
	}))
	select {}
}
