#!/usr/bin/env fish

# Local preview server for r3bl.com static site.

if not command -q miniserve
    echo "Error: 'miniserve' not found in PATH." >&2
    exit 1
end

set -l script_dir (path dirname (path resolve (status filename)))
exec miniserve --index index.html $argv "$script_dir"
