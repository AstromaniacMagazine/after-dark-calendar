# Target catalogue

The adapted [search data](openngc.json) are distributed under [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Original [OpenNGC](https://github.com/mattiaverga/OpenNGC/tree/d839b002484f4de9b3c3ead060df2bf12bc1e072) by Mattia Verga and contributors. See the original project's credits for NED, HyperLEDA, SIMBAD, HEASARC and other sources. The calendar's general copyright notice does not supersede this licence.

Astromaniac Magazine filtered NGC.csv and addendum.csv to identified objects, normalised identifiers, converted sexagesimal J2000 coordinates and retained common names and selected aliases. The rows contain designation, right ascension in hours, declination in degrees, Messier number (0 when absent), object type, names and aliases. Names and coordinates of extended objects can vary with the adopted centre. The historical identification of M102 is disputed. This search uses [NGC 5866 as in NASA's Hubble catalogue](https://science.nasa.gov/image-detail/ngc5866/).

Run `node scripts/build-openngc.mjs` with Node 24 to reproduce the separate dataset. Search runs on the device. No user query or observing position is sent to OpenNGC.

## Additional designations and positions in 1.3

The OpenNGC adaptation now retains more catalogue identifiers including PGC, ESO, MCG and LBN. The separate [DSO tables](dso/) derive from [David Nash / AstroNexus, dso.csv](https://github.com/astronexus/HYG-Database/tree/c7f7f883fe678cc7680169a50ccd7dcc49b060ce/misc) under [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/), with the same licence for these adaptations. We selected positions and identifiers, filtered invalid and duplicate entries, normalised IDs and split the data for on-demand lookup. Run node scripts/build-dso.mjs after regenerating OpenNGC. Direct ID lookup covers PGC, UGC, ESO, PK, Collinder, Palomar and Terzan. The host receives the requested group filename, never a full search string or manually entered position. Other catalogue coverage is partial.

## Stars and supplementary deep-sky objects in 1.3.1

The named and numbered star tables are selections from [David Nash / AstroNexus HYG 4.1](https://github.com/astronexus/HYG-Database/tree/c7f7f883fe678cc7680169a50ccd7dcc49b060ce/hyg/CURRENT), adapted under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Rebuild with node scripts/build-stars.mjs. Positions are catalogue centres, without proper motion corrections. Extended identifiers use the upstream [Stellarium 3.23 standard catalogue](https://github.com/Stellarium/stellarium/blob/9ca023a97f344975e1faa96f91b20a4c18a7c02b/nebulae/default/catalog.txt) on demand. A first lookup requires internet access. No target or coordinates are submitted to that service.
