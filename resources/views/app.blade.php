<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- This enables React Fast Refresh --}}
        @viteReactRefresh

        {{-- Load your app entrypoint --}}
        @vite('resources/js/app.jsx')

        {{-- Inertia head --}}
        @inertiaHead
    </head>
    <body class="antialiased">
        @inertia
    </body>
</html>
