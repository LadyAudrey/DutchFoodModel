#!/bin/bash

# Opens your site in the browser for editing
cd "$(dirname "$0")/YourNest" || exit 1
npx astro dev --open
