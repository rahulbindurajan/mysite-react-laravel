<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::inertia('/docs/php', 'docs/Php');
Route::inertia('/docs/laravel', 'docs/Laravel');
Route::inertia('/docs/javascript', 'docs/Javascript');
Route::inertia('/docs/react', 'docs/React');
Route::inertia('/docs/typescript', 'docs/Typescript');
Route::inertia('/docs/tailwind-css', 'docs/Tailwind-css');
Route::inertia('/docs/mysql', 'docs/Mysql');
Route::inertia('/docs/git', 'docs/Git');

require __DIR__.'/settings.php';
