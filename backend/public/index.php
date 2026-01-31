<?php

use App\Kernel;

// On définit le chemin
$autoloadFile = dirname(__DIR__) . '/vendor/autoload_runtime.php';

// Si le fichier existe, on l'inclut (l'utilisation de require reste 
// obligatoire pour l'autoloader)
if (is_file($autoloadFile)) {
    require $autoloadFile;
}

return static function (array $context): Kernel {
    return new Kernel(
        $context['APP_ENV'],
        (bool) $context['APP_DEBUG']
    );
};