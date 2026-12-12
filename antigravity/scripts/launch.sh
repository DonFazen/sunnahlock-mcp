#!/bin/sh
set -eu
helper=/Applications/SunnahLock.app/Contents/MacOS/sunnahlock-mcp
requirement='anchor apple generic and identifier "com.sunnahlock.mcp" and certificate leaf[subject.OU] = "CRLF35AJ62" and certificate leaf[field.1.2.840.113635.100.6.1.13] exists'
if ! /usr/bin/codesign --verify --strict -R="$requirement" "$helper" 2>/dev/null; then
    echo 'Install the signed Sunnah Lock app in /Applications from https://sunnahlock.com/mac/ and reconnect.' >&2
    exit 1
fi
exec "$helper"
