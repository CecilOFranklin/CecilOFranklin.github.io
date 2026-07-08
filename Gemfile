source "https://rubygems.org"

# Build with the exact toolchain GitHub Pages uses in production, so a
# successful local build matches what actually deploys. This pins Jekyll
# (currently 3.10.x) and its LibSass-based sass-converter — notably, the
# SCSS module system (@use/@forward) is NOT available here, so use @import.
gem "github-pages", group: :jekyll_plugins

# Plugins beyond the github-pages default set can be added here (must be on
# the Pages allow-list to take effect on the live site).

# Windows / JRuby timezone data
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "webrick", "~> 1.9"   # needed for `jekyll serve` on Ruby 3.x
