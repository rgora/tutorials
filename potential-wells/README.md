# Free particle and potential wells

[Interactive tutorial (English)](https://rgora.github.io/tutorials/potential-wells/) · [Wersja interaktywna (polski)](https://rgora.github.io/tutorials/potential-wells/?lang=pl)

Change the width of one, two or three wells, the barrier width and potential height. The page calculates stationary bound energies, wavefunctions, probability densities and barrier probabilities in your browser. For two wells it also reports the lowest energy splitting and two-state transfer time. No Python installation is needed for this version.

Tutorials accompanying Robert W. Góra’s [Mathematical Models lecture notes](https://huckel.pl/teaching/). The notebooks use SymPy, NumPy, SciPy and Matplotlib to study a free particle, a particle in a box, finite wells, barrier penetration and tunnelling between coupled wells.

| Language | Notebook | Run | Preview |
|---|---|---|---|
| Polski | [Czastka_i_studnie.ipynb](Czastka_i_studnie.ipynb) | [Google Colab](https://colab.research.google.com/github/rgora/tutorials/blob/main/potential-wells/Czastka_i_studnie.ipynb) | [HTML](https://huckel.pl/wp-content/uploads/teaching/Czastka_i_studnie.html) |
| English | [Free_particle_and_potential_wells.ipynb](Free_particle_and_potential_wells.ipynb) | [Google Colab](https://colab.research.google.com/github/rgora/tutorials/blob/main/potential-wells/Free_particle_and_potential_wells.ipynb) | [HTML](https://huckel.pl/wp-content/uploads/teaching/Free_particle_and_potential_wells.html) |

In Colab choose **Runtime → Run all**. To use a local Jupyter environment, install `sympy numpy scipy matplotlib` and run the cells in order. Sections 5–7 are an optional numerical extension.

## Browser calculation

`solver.js` diagonalises a three-point finite-difference Hamiltonian on a 0.05 Å grid using Sturm bisection and inverse iteration. States are normalised and orthogonalised. The potential is zero in each well and V₀ both between the wells and in the exterior region. The electron mass is fixed. Up to six bound states are displayed. The interface describes finite-grid and box-size errors and compares the single-well ground state with the exact matching solution.

Validation against SciPy `eigh_tridiagonal` covered 27 parameter sets: the default settings for one, two and three wells, and the corner combinations of well width 2/12 Å, barrier width 0.25/6 Å, potential height 0.5/30 eV and one/two/three wells. The maximum energy difference was below 4 × 10⁻¹² eV; eigenvector residuals were below 4 × 10⁻¹² eV and normalisation/orthogonality errors below 4 × 10⁻¹⁵. This checks the matrix solver, rather than eliminating grid or finite-box errors.

## Tunnelling animation

The **Tunnelling in time / Tunelowanie w czasie** section animates an equal-weight superposition of the two lowest bound states in two wells. Start/pause, a time slider spanning 0–2t*, and a reset button control playback. The relative sign initially localises the packet on the left. The plot uses a fixed density scale and reports probabilities in each half-space, the internal-barrier probability and the discrete probability current across the centre. The physical transfer time is t* = h/(2ΔE); an on-screen return cycle takes eight seconds. Changing the potential pauses and resets time.

Run `node check_animation.js` to check normalisation, left/right exchange, recurrence and continuity between probability flow and the central current. The maximum tested normalisation and recurrence errors were below 2 × 10⁻¹⁵; the current agreed with a numerical time derivative to within 2 × 10⁻⁹ fs⁻¹. Localisation is incomplete for weak barriers, as described in the interface.
