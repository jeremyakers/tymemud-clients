<?php
// Rebuilds tyme-notify.mpackage (a Mudlet package zip) from src/. The game offers it to Mudlet and the web client via GMCP Client.GUI.
declare(strict_types=1);
if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('This build tool must be run from the command line.');
}
// libzip turns the fixed ZIP time below into a DOS date with the C library's time zone: pin it so every machine builds the same bytes.
putenv('TZ=UTC');
date_default_timezone_set('UTC');
$dir = __DIR__;
$out = $dir . '/tyme-notify.mpackage';
@unlink($out);
$zip = new ZipArchive();
if ($zip->open($out, ZipArchive::CREATE) !== true) {
    fwrite(STDERR, "cannot create $out\n");
    exit(1);
}
foreach (['config.lua', 'starter_map.lua', 'tyme-notify.xml'] as $name) {
    $zip->addFile($dir . '/src/' . $name, $name);
    $zip->setMtimeName($name, 315532800); // fixed time: rebuilding unchanged sources gives the same bytes
    $zip->setExternalAttributesName($name, ZipArchive::OPSYS_UNIX, 0100644 << 16); // fixed mode, whatever the checkout's file modes
}
$zip->close();
echo "built $out\n";
