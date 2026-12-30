# VERA · Physics

[Watch the film](https://canopy-world.github.io/VERA-demos/#film) · [Four demos](https://canopy-world.github.io/VERA-demos/#demos) · [Moving mesh](https://canopy-world.github.io/VERA-demos/#mesh)

A 60-second film with an original instrumental score and a 90-second silent reel. The reel replays selected events from different viewing angles. The on-screen clocks show simulation time.

| Study | Start in the reel | Field |
| --- | --- | --- |
| [Spray and vortices](https://canopy-world.github.io/VERA-demos/#spray) | 00:00 | Water droplets, air vortices and air trails around an open-wheel car |
| [Supersonic jets](https://canopy-world.github.io/VERA-demos/#jets) | 00:20 | Mach number on a moving mesh |
| [GPU cooling](https://canopy-world.github.io/VERA-demos/#cooling) | 00:44 | Chip and cold plate, pin-fin wakes and water temperature |
| [Helium flow](https://canopy-world.github.io/VERA-demos/#helium) | 01:06 | Streamlines at the pore scale and across a conceptual spherical core |

The homepage loop shows water spray and air vortices at Q = 750 s⁻². A brief dissolve joins two instants near the end of the pass. Reduced motion and data saving start with a still image.

The [race car demo](https://canopy-world.github.io/VERA-demos/#car) opens on the wake at 700.8 ms. Choose **Play chapter** to compare eight seconds of Q surfaces with the same eight seconds of air trails. Choose **Explore in 3D** during the car chapter to rotate the view or adjust the threshold.

The interactive mesh uses 161 snapshots of a cross section in the 102 million cell computation. It displays every other row and column, with a 0.25 ms interval between frames. See the simulation notes on the page for the scope of each model.

## 3D demos

[Race car](https://canopy-world.github.io/VERA-demos/#car) · [Single nozzle](https://canopy-world.github.io/VERA-demos/engine/) · [33 engines](https://canopy-world.github.io/VERA-demos/jets/?lang=en#field) · [GPU cooling](https://canopy-world.github.io/VERA-demos/#gpu)

These viewers use WebGL 2. The 33-engine viewer uses a separate, finer run. The jet simulations omit combustion. The studies illustrate numerical methods and are unsuitable for predicting the performance of real equipment.

### Spray and air vortices

[Combined view](https://canopy-world.github.io/VERA-demos/#car) · [Front wheel](https://canopy-world.github.io/VERA-demos/car/#wheel) · [Wake](https://canopy-world.github.io/VERA-demos/car/#wake) · [Air trails](https://canopy-world.github.io/VERA-demos/car/#trails)

[Watch the Q surfaces](https://canopy-world.github.io/VERA-demos/car/spray-q.mp4) or [compare air trails](https://canopy-world.github.io/VERA-demos/car/spray-air.mp4). Both silent clips use the same 201 snapshots and cameras.

- **Both** overlays water and air from one two-way coupled simulation at 72 km/h in 80 mm of water. [Open the wake at 700.8 ms](https://canopy-world.github.io/VERA-demos/car/#wake) and press play to resume.
- Under **Layers**, switch between **Q vortices** and **Air trails** at the same instant. The Q isosurface defaults to 750 s⁻². Raise the threshold to isolate stronger rotation or lower the opacity to see more of the spray. Blue and warm tints indicate negative and positive streamwise air vorticity, respectively. The positive axis points from the nose towards the wake.
- **Air trails** follow passive markers integrated through the sampled, time-dependent velocity field. Their colour shows air speed relative to the car, capped at 30 m/s. The sampled water particles are enlarged blue dots.
- Each saved air field has 75 × 25 × 38 samples. Frames are 4.8 ms apart. We compute [Q from rotation and strain](https://doi.org/10.1017/jfm.2019.75) using the velocity gradient in physical coordinates. The sample spacing limits visible detail. The simulation boundaries limit the spray. The overlays alone cannot establish that a particular vortex caused a droplet to move.

### GPU cooling

[Explore the assembly](https://canopy-world.github.io/VERA-demos/#gpu) · [Watch the chapter](https://canopy-world.github.io/VERA-demos/#cooling)

A conceptual silicon die sits below a copper base and 189 staggered pins. **Layers** lets you separate or assemble the parts, hide the pins or water and show every eighth line of the surface grid. The spacing between the die and plate is for viewing. Select **Chip** to isolate the thermal pattern on the die.

The viewer interpolates 111 colour images at 0.8 ms intervals. Each includes eight layers of water and one die surface. Temperature controls colour, with different scales for the water and silicon. In the **Vortices** view the magnitude of vorticity controls opacity. The film also shows signed vorticity on a fixed midplane. This model covers the chip and its cooler.

## Local preview

Serve the repository root on a loopback HTTP server and open it in your browser. The static site uses relative links and needs no build step.

## Credits

Car geometry adapted from [Aston Martin F1 AMR23 2023 by Redgrund](https://sketchfab.com/3d-models/aston-martin-f1-amr23-2023-f6ba825a43b146a9b669934a4e1fd529), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The simulation geometry and livery were modified for VERA. No team affiliation.

The bundled viewers include [Three.js](THREE-LICENSE.txt) and the [meshoptimizer decoder](MESHOPT-LICENSE.txt). The instrumental score was created with Sound.
