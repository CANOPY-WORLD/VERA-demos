# VERA · Fluid Dynamics

[Watch the film](https://canopy-world.github.io/VERA-demos/#film) · [Four flow studies](https://canopy-world.github.io/VERA-demos/#demos) · [Moving mesh](https://canopy-world.github.io/VERA-demos/#mesh)

A 60-second film with an original instrumental score and a 90-second silent reel. The reel replays selected events from different viewing angles. The on-screen clocks show simulation time.

| Study | Start in the reel | Field |
| --- | --- | --- |
| [Water spray](https://canopy-world.github.io/VERA-demos/#spray) | 00:00 | Sampled water particles and speed around an open-wheel car |
| [Supersonic jets](https://canopy-world.github.io/VERA-demos/#jets) | 00:20 | Mach number on a moving mesh |
| [GPU cooling](https://canopy-world.github.io/VERA-demos/#cooling) | 00:44 | In-plane motion, vorticity and water temperature |
| [Helium flow](https://canopy-world.github.io/VERA-demos/#helium) | 01:06 | Streamlines at the pore scale and across a conceptual spherical core |

The interactive mesh uses 161 snapshots of a cross section in the 102 million cell computation. It displays every other row and column, with a 0.25 ms interval between frames. See the simulation notes on the page for the scope of each model.

## 3D demos

[Race car](https://canopy-world.github.io/VERA-demos/car/) · [Single nozzle](https://canopy-world.github.io/VERA-demos/engine/) · [33 engines](https://canopy-world.github.io/VERA-demos/jets/?lang=en#field)

These viewers use WebGL 2. The 33-engine viewer uses a separate, finer run. The jet simulations omit combustion. The studies illustrate numerical methods and are unsuitable for predicting the performance of real equipment.

## Local preview

Serve the repository root on a loopback HTTP server and open it in your browser. The static site uses relative links and needs no build step.

## Credits

Car geometry adapted from [Aston Martin F1 AMR23 2023 by Redgrund](https://sketchfab.com/3d-models/aston-martin-f1-amr23-2023-f6ba825a43b146a9b669934a4e1fd529), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The simulation geometry and livery were modified for VERA. No team affiliation.

The bundled viewers include [Three.js](THREE-LICENSE.txt) and the [meshoptimizer decoder](MESHOPT-LICENSE.txt). The instrumental score was created with Sound.
