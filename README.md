# Moss Restlet development

Use JDK 21+ and Ant. `ant jar` compiles with debug symbols and deprecation
warnings and packages classes, sources, and resources in `build/dist`.
The build is local to this project; it no longer includes the shared legacy
`ca.digitalcave.build` script with its Java 11 compiler setting.

Keep this checkout beside `ca.digitalcave.buddilive`. Eclipse retains the project
reference so breakpoints and source edits work across both projects. Select
JDK 21+ for each project, refresh both, and clean/rebuild both after upgrading.
Buddi Live's Ant build also compiles and packages this source checkout.

Public dependencies are pinned in `tools/dependencies.xml`. `ant update-dependencies`
refreshes the checked-in JARs with Maven 3.9+. Update `.classpath` when filenames
change. Shared libraries match Buddi Live: Restlet 2.6.1 (the final servlet-capable
line), Jakarta Servlet 6, FreeMarker 2.3.35, SLF4J 2.0.20, Commons Lang 3.22.0,
Commons Codec 1.23.0, JSON 20260814, and ZXing 3.5.4. TOTP remains at its latest
release 1.7.1; the private Moss Crypto JAR matches Buddi Live's existing artifact.
The unused SAML, XML Security, Joda-Time, and javax Servlet libraries were removed.

Restlet's servlet extension is deprecated as a class in 2.6 but remains necessary
for WAR deployment. Compilation reports deprecation warnings; new code should
use supported methods. Put `else if` and `else` on their own lines and always use
braces for conditional blocks, including single-statement blocks.
