#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
staging_dir=$(mktemp -d "${TMPDIR:-/tmp}/moss-restlet-dependencies.XXXXXX")
trap 'rm -rf "$staging_dir"' EXIT HUP INT TERM
"${MVN:-mvn}" -B -f tools/dependencies.xml \
    org.apache.maven.plugins:maven-dependency-plugin:3.9.0:copy-dependencies \
    -DoutputDirectory="$staging_dir"
# Preserve the private Moss Crypto artifact, which is not on Maven Central.
find lib -maxdepth 1 -name '*.jar' ! -name 'moss-*.jar' -delete
cp "$staging_dir/"*.jar lib/
printf '%s\n' 'Dependencies refreshed. Refresh and clean the Eclipse project.'
