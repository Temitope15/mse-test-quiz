const quizData = [
    // --- Topic: Crystal Defects ---
    {
        question: "Which of the following is NOT an example of a planar defect?",
        options: ["Grain boundary", "Stacking fault", "Twin boundary", "Bulk defect", "Phase boundary"],
        correctIndex: 3,
        explanation: "Planar defects (2D defects) occur along a plane. They include grain boundaries, stacking faults, and twin boundaries. A bulk defect (like voids, cracks, or pores) is a 3D volume defect, not a planar one."
    },
    {
        question: "A piece of copper crystal is heated from room temperature to 1080°C. Calculate the concentration of vacancies at 1080°C, if the energy of vacancy formation in copper is 1.0 eV (k = 8.62 x 10^-5 eV/K).",
        options: ["1.5 x 10^-4", "8.5 x 10^-4", "1.85 x 10^-4", "2.5 x 10^4", "1.88 x 10^-4"],
        correctIndex: 4,
        explanation: "Using Arrhenius eq: N_v/N = exp(-Qv/kT). T = 1080 + 273 = 1353 K. Calculation: exp(-1.0 / (8.62x10^-5 * 1353)) ≈ 1.88 x 10^-4. (Note: standard past questions sometimes round this to 1.5x10^-4 depending on the given constant approximation, but exactly it is 1.88x10^-4)."
    },
    {
        question: "A cation-anion vacancy pair in an ionic crystal is called?",
        options: ["Frenkel defect", "Schottky defect", "Divacancy", "Interstitialcy", "Stacking fault"],
        correctIndex: 1,
        explanation: "A Schottky defect consists of a pair of vacancies (one cation and one anion) which preserves overall electrical neutrality in the ionic crystal."
    },
    {
        question: "A dislocation whose Burger's vector is perpendicular to its dislocation line is called?",
        options: ["Edge dislocation", "Screw dislocation", "Mixed dislocation", "Sessile dislocation", "Point defect"],
        correctIndex: 0,
        explanation: "An Edge dislocation has its Burgers vector perpendicular to the dislocation line (visualized as an extra half-plane of atoms). A screw dislocation is parallel to the dislocation line."
    },
    {
        question: "If an ion is displaced from its regular lattice site into an interstitial site, leaving a vacancy behind, this is known as a:",
        options: ["Schottky defect", "Frenkel defect", "Substitutional impurity", "Edge dislocation", "Twin boundary"],
        correctIndex: 1,
        explanation: "A Frenkel defect is a point defect consisting of a vacancy and an interstitial pair, usually formed when an ion (often the smaller cation) moves to an interstitial site."
    },

    // --- Topic: Heat Treatment & Processing ---
    {
        question: "_____ is the process of subjecting a metal to carbon and nitrogen at high temperatures in a furnace in the presence of carbon- and nitrogen-rich gases or liquids.",
        options: ["Carbonitriding", "Nitriding", "Ionitriding", "Carburizing", "Cyaniding"],
        correctIndex: 0,
        explanation: "Carbonitriding is a case-hardening process that introduces BOTH carbon and nitrogen simultaneously into the surface of a steel part. Carburizing introduces only carbon."
    },
    {
        question: "Which heat treatment process is primarily used to relieve internal stresses, soften the material, and increase ductility?",
        options: ["Quenching", "Tempering", "Annealing", "Normalizing", "Austempering"],
        correctIndex: 2,
        explanation: "Annealing involves heating the material and cooling it slowly (usually in the furnace) to reverse the effects of cold working, relieve stresses, and significantly improve ductility."
    },
    {
        question: "The very hard, brittle phase formed in steel when austenite is cooled very rapidly (quenched) is called:",
        options: ["Pearlite", "Bainite", "Cementite", "Martensite", "Ferrite"],
        correctIndex: 3,
        explanation: "Martensite is a supersaturated solid solution of carbon in iron. It forms through a diffusionless shear transformation during rapid quenching, making it extremely hard and brittle."
    },
    {
        question: "Fick's First Law of Diffusion states that the diffusion flux is proportional to:",
        options: ["Temperature", "Time", "The concentration gradient", "The volume of the material", "Pressure"],
        correctIndex: 2,
        explanation: "Fick's First Law is J = -D(dC/dx). The flux (J) is directly proportional to the concentration gradient (dC/dx). It describes steady-state diffusion."
    },
    {
        question: "Tempering is usually performed after which process to reduce brittleness?",
        options: ["Annealing", "Normalizing", "Quenching", "Carburizing", "Cold working"],
        correctIndex: 2,
        explanation: "Quenching produces martensite, which is too brittle for most applications. Tempering (reheating to a lower temperature) restores some ductility and toughness while sacrificing a little hardness."
    },

    // --- Topic: Mechanical Properties ---
    {
        question: "What mechanical property measures a material's resistance to localized plastic deformation (e.g., scratching or indentation)?",
        options: ["Toughness", "Hardness", "Ductility", "Stiffness", "Tensile Strength"],
        correctIndex: 1,
        explanation: "Hardness is strictly the resistance to surface indentation or scratching. Toughness is energy absorption, and ductility is plastic strain before fracture."
    },
    {
        question: "The area under the entire engineering stress-strain curve up to the point of fracture represents:",
        options: ["Yield strength", "Resilience", "Toughness", "Ductility", "Young's Modulus"],
        correctIndex: 2,
        explanation: "Toughness is the total energy a material can absorb before it fractures, represented by the total area under the stress-strain curve. Resilience is the area only up to the yield point (elastic region)."
    },
    {
        question: "Which failure mechanism occurs under repeated or cyclic loading at stress levels below the material's yield strength?",
        options: ["Creep", "Fatigue", "Brittle fracture", "Ductile fracture", "Buckling"],
        correctIndex: 1,
        explanation: "Fatigue failure happens due to cyclic stress. Even if the peak stress is well below the yield strength, microscopic cracks can initiate and grow over thousands or millions of cycles until sudden failure."
    },
    {
        question: "Time-dependent permanent deformation of a material subjected to a constant load at elevated temperatures is known as:",
        options: ["Fatigue", "Elasticity", "Plasticity", "Creep", "Necking"],
        correctIndex: 3,
        explanation: "Creep is the slow, progressive deformation of a material under constant stress. It is highly dependent on temperature and usually becomes significant when T > 0.4 * Melting Temperature (in Kelvin)."
    },
    {
        question: "Hooke's Law (Stress = Modulus × Strain) is valid only in which region of the stress-strain curve?",
        options: ["Plastic region", "Elastic region", "Strain hardening region", "Necking region", "Fracture region"],
        correctIndex: 1,
        explanation: "Hooke's Law defines linear elasticity. Once the yield point is passed, the material enters the plastic region where deformation is permanent and the stress-strain relationship is no longer linear."
    },

    // --- Topic: Crystal Structures ---
    {
        question: "What is the Atomic Packing Factor (APF) for a Face-Centered Cubic (FCC) crystal structure?",
        options: ["0.52", "0.68", "0.74", "0.34", "1.0"],
        correctIndex: 2,
        explanation: "FCC and HCP structures have the highest possible APF for spheres of equal size, which is 0.74 (meaning 74% of the volume is occupied by atoms). BCC is 0.68, and Simple Cubic is 0.52."
    },
    {
        question: "How many atoms are effectively contained within a single Body-Centered Cubic (BCC) unit cell?",
        options: ["1", "2", "4", "6", "14"],
        correctIndex: 1,
        explanation: "A BCC unit cell has 8 corner atoms (each shared by 8 cells, so 8 * 1/8 = 1 atom) and 1 center atom that is completely inside the cell. Total = 1 + 1 = 2 atoms."
    },
    {
        question: "Which of the following metals typically crystallizes in an FCC structure at room temperature?",
        options: ["Iron", "Tungsten", "Aluminum", "Chromium", "Titanium"],
        correctIndex: 2,
        explanation: "Aluminum, Copper, Gold, and Silver are classic examples of FCC metals. Iron (at room temp), Tungsten, and Chromium are BCC. Titanium is HCP."
    },
    {
        question: "The Coordination Number (the number of nearest neighbor atoms) for a Hexagonal Close-Packed (HCP) structure is:",
        options: ["6", "8", "10", "12", "14"],
        correctIndex: 3,
        explanation: "Both HCP and FCC structures are close-packed, meaning each atom is surrounded by exactly 12 nearest neighbors. BCC has a coordination number of 8."
    },
    {
        question: "Miller indices are used to specify:",
        options: ["The number of defects", "Crystallographic planes and directions", "The cooling rate of alloys", "Electron mobility", "Hardness numbers"],
        correctIndex: 1,
        explanation: "Miller indices (like (111) or [100]) are a notation system in crystallography for planes in crystal (Bravais) lattices."
    },

    // --- Topic: Phase Diagrams & Alloys ---
    {
        question: "On a phase diagram, the line above which a material is completely liquid is called the:",
        options: ["Solidus line", "Solvus line", "Eutectic line", "Liquidus line", "Tie line"],
        correctIndex: 3,
        explanation: "The liquidus line separates the all-liquid phase region from the solid+liquid phase region. The solidus line is the line below which the material is completely solid."
    },
    {
        question: "A reaction where a single liquid phase cools and simultaneously transforms into two distinct solid phases is called a:",
        options: ["Eutectoid reaction", "Peritectic reaction", "Eutectic reaction", "Monotectic reaction", "Allotropic reaction"],
        correctIndex: 2,
        explanation: "L -> S1 + S2 is a Eutectic reaction. A Eutectoid reaction is similar but starts with a solid: S1 -> S2 + S3."
    },
    {
        question: "In the Iron-Carbon phase diagram, Pearlite is a microstructural mixture consisting of alternating layers of:",
        options: ["Austenite and Martensite", "Ferrite and Cementite", "Bainite and Pearlite", "Graphite and Ferrite", "Austenite and Ferrite"],
        correctIndex: 1,
        explanation: "Pearlite forms from the eutectoid decomposition of austenite and consists of lamellae (alternating layers) of alpha-ferrite (soft) and cementite (Fe3C, hard)."
    },
    {
        question: "What is the maximum solubility of carbon in alpha-ferrite at room temperature?",
        options: ["2.14%", "0.76%", "4.3%", "0.022%", "0.008%"],
        correctIndex: 4,
        explanation: "Alpha-ferrite can hold almost no carbon. The maximum solubility is 0.022% at 727°C, and it drops to less than 0.008% at room temperature."
    },
    {
        question: "Which rule is used to determine the mass fractions of phases present in a two-phase region of a phase diagram?",
        options: ["Hume-Rothery Rules", "Gibbs Phase Rule", "Lever Rule", "Fick's Rule", "Bragg's Law"],
        correctIndex: 2,
        explanation: "The Lever Rule is a geometric tool used on tie-lines in phase diagrams to calculate the weight percentage or mass fraction of each phase present."
    },

    // --- Topic: Electronic & Magnetic Properties ---
    {
        question: "Which of the following factors affects electron mobility in a metal?",
        options: ["Thermal agitation", "Crystal imperfections", "Degree of cold work", "All of the above", "None of the above"],
        correctIndex: 3,
        explanation: "All these factors increase the scattering of conduction electrons. Thermal agitation increases lattice vibrations (phonons), while imperfections and cold work (dislocations) physically disrupt the lattice, all reducing mobility."
    },
    {
        question: "Materials with a large energy band gap (> 2 eV) between the valence band and conduction band are classified as:",
        options: ["Conductors", "Semiconductors", "Superconductors", "Insulators", "Metals"],
        correctIndex: 3,
        explanation: "Insulators have a wide band gap, meaning it requires immense energy for an electron to jump to the conduction band. Semiconductors have a narrow gap (< 2 eV), and metals have overlapping bands."
    },
    {
        question: "Doping Silicon (Group IV) with Phosphorus (Group V) creates an:",
        options: ["n-type semiconductor", "p-type semiconductor", "intrinsic semiconductor", "insulator", "superconductor"],
        correctIndex: 0,
        explanation: "Phosphorus has 5 valence electrons. 4 bond with silicon, leaving 1 extra electron free to conduct charge. Since the charge carrier is negative (electron), it is an n-type semiconductor."
    },
    {
        question: "The temperature above which a ferromagnetic material loses its permanent magnetism and becomes paramagnetic is the:",
        options: ["Debye Temperature", "Curie Temperature", "Melting Temperature", "Glass Transition Temperature", "Critical Temperature"],
        correctIndex: 1,
        explanation: "The Curie Temperature (Tc) is the point where thermal agitation destroys the alignment of magnetic moments, causing the transition from ferromagnetic to paramagnetic."
    },
    {
        question: "The complete ejection of magnetic field lines from the interior of a superconductor as it transitions into the superconducting state is known as:",
        options: ["Faraday Effect", "Hall Effect", "Meissner Effect", "Peltier Effect", "Seebeck Effect"],
        correctIndex: 2,
        explanation: "The Meissner effect is the defining characteristic of perfect diamagnetism in superconductors, causing magnets to levitate above them."
    },

    // --- Expanded Questions: Polymers, Ceramics, Composites ---
    {
        question: "Which type of polymer can be repeatedly melted, reshaped, and cooled without undergoing a chemical change?",
        options: ["Thermosetting polymers", "Elastomers", "Thermoplastics", "Vulcanized rubber", "Epoxies"],
        correctIndex: 2,
        explanation: "Thermoplastics have weak secondary bonds between polymer chains, allowing them to slide past each other when heated. Thermosets form permanent cross-links and degrade rather than melt."
    },
    {
        question: "Ceramics are generally characterized by which type of chemical bonding?",
        options: ["Purely metallic", "Covalent and Ionic", "Van der Waals only", "Hydrogen bonding", "Metallic and Van der Waals"],
        correctIndex: 1,
        explanation: "Ceramics are compounds of metallic and non-metallic elements. Their bonds are typically a mixture of strong ionic and covalent bonds, making them hard, brittle, and heat-resistant."
    },
    {
        question: "In a composite material, the phase that binds the reinforcement and transfers the load to it is called the:",
        options: ["Dispersed phase", "Matrix phase", "Particulate phase", "Fiber phase", "Alloy phase"],
        correctIndex: 1,
        explanation: "Composites consist of a reinforcement (like carbon fibers) embedded in a matrix (like epoxy resin). The matrix protects the fibers and transfers external loads to them."
    },
    {
        question: "The temperature at which an amorphous polymer transitions from a hard, glassy state to a softer, rubbery state is the:",
        options: ["Melting point (Tm)", "Boiling point", "Curie temperature", "Glass transition temperature (Tg)", "Eutectic temperature"],
        correctIndex: 3,
        explanation: "Tg is specific to amorphous and semi-crystalline polymers. Below Tg, polymer chains are frozen in place (glassy). Above Tg, they have enough thermal energy to move slightly (rubbery)."
    },
    {
        question: "Vulcanization is a process used to improve the properties of natural rubber by adding:",
        options: ["Carbon", "Sulfur", "Nitrogen", "Oxygen", "Phosphorus"],
        correctIndex: 1,
        explanation: "Vulcanization introduces sulfur cross-links between polymer chains in rubber. This prevents the chains from slipping past each other entirely, making the rubber elastic and durable."
    },

    // --- Expanded Questions: Advanced Properties & Testing ---
    {
        question: "In which type of corrosion does one metal act as an anode and corrode faster than normal when in electrical contact with a different, more noble metal in an electrolyte?",
        options: ["Pitting corrosion", "Crevice corrosion", "Galvanic corrosion", "Stress corrosion cracking", "Erosion corrosion"],
        correctIndex: 2,
        explanation: "Galvanic corrosion occurs when two dissimilar metals are coupled in an electrolyte. The more reactive metal (anode) corrodes, while the less reactive metal (cathode) is protected."
    },
    {
        question: "The Charpy V-notch test is primarily used to measure a material's:",
        options: ["Tensile strength", "Fatigue limit", "Impact toughness", "Hardness", "Creep rate"],
        correctIndex: 2,
        explanation: "The Charpy impact test involves striking a notched specimen with a pendulum. It measures the energy absorbed during rapid fracture, evaluating the material's impact toughness and ductile-to-brittle transition."
    },
    {
        question: "What is the primary purpose of adding Chromium to steel to create 'Stainless Steel'?",
        options: ["To increase ductility", "To form a passive oxide layer", "To lower the melting point", "To increase magnetic properties", "To make it lighter"],
        correctIndex: 1,
        explanation: "Chromium (> 11%) reacts with oxygen to form a thin, invisible, self-healing layer of Chromium Oxide (Cr2O3) on the surface, which prevents further oxidation (rusting). This is called passivation."
    },
    {
        question: "According to the Hume-Rothery rules, which of the following is required for two metals to have complete solid solubility?",
        options: ["Different crystal structures", "Atomic radii differing by more than 15%", "Similar electronegativities", "Different valences", "Vastly different melting points"],
        correctIndex: 2,
        explanation: "Hume-Rothery rules state that for complete solid solubility, metals should have: <15% difference in atomic radii, the SAME crystal structure, similar electronegativities, and similar valences."
    },
    {
        question: "A material that is identical in properties in all crystallographic directions is termed:",
        options: ["Anisotropic", "Isotropic", "Polycrystalline", "Amorphous", "Allotropic"],
        correctIndex: 1,
        explanation: "Isotropic means properties are independent of direction. Anisotropic materials have properties that change depending on the crystallographic direction tested."
    },

    // --- Topic: Additional Deep-Cuts (Rounding to 50) ---
    {
        question: "Which defect type is heavily generated during cold-working (plastic deformation) of a metal?",
        options: ["Vacancies", "Schottky defects", "Dislocations", "Grain boundaries", "Substitutional impurities"],
        correctIndex: 2,
        explanation: "Cold working specifically increases the dislocation density in a metal, causing them to entangle and impede further movement, which leads to strain hardening."
    },
    {
        question: "Which of the following describes the relationship between true stress (σ_T) and engineering stress (σ)?",
        options: ["σ_T = σ", "σ_T = σ(1 + ε)", "σ_T = σ / ε", "σ_T = σ - ε", "σ = σ_T(1 + ε)"],
        correctIndex: 1,
        explanation: "True stress accounts for the actual instantaneous cross-sectional area, which shrinks as it stretches. It is calculated as True Stress = Engineering Stress * (1 + Engineering Strain)."
    },
    {
        question: "The phenomenon where a metal exists in more than one crystal structure depending on temperature (e.g., iron changing from BCC to FCC) is called:",
        options: ["Isomorphism", "Allotropy (Polymorphism)", "Anisotropy", "Eutectoidism", "Recrystallization"],
        correctIndex: 1,
        explanation: "Allotropy or polymorphism is the ability of a solid material to exist in more than one form or crystal structure."
    },
    {
        question: "In X-ray diffraction, Bragg's law is given by nλ = 2d sinθ. What does 'd' represent?",
        options: ["Wavelength of the X-ray", "Diffraction angle", "Interplanar spacing", "Atomic diameter", "Order of reflection"],
        correctIndex: 2,
        explanation: "In Bragg's law, 'd' represents the distance between parallel crystallographic planes (interplanar spacing)."
    },
    {
        question: "What microstructural feature acts as the primary barrier to dislocation motion, thereby increasing the yield strength according to the Hall-Petch equation?",
        options: ["Vacancies", "Grain boundaries", "Electrons", "Isotopes", "Phonons"],
        correctIndex: 1,
        explanation: "The Hall-Petch equation relates yield strength to grain size. Grain boundaries act as pinning points, stopping dislocation movement. Smaller grains = more boundaries = higher strength."
    },
    {
        question: "Which polymer synthesis process involves the joining of monomers with the elimination of a small molecule, usually water?",
        options: ["Addition polymerization", "Condensation polymerization", "Vulcanization", "Copolymerization", "Extrusion"],
        correctIndex: 1,
        explanation: "Condensation (or step-growth) polymerization forms polymers by linking molecules together while producing a byproduct like water. Addition polymerization has no byproduct."
    },
    {
        question: "The critical resolved shear stress (CRSS) is the minimum shear stress required to initiate:",
        options: ["Fracture", "Slip (dislocation motion)", "Melting", "Phase transformation", "Oxidation"],
        correctIndex: 1,
        explanation: "CRSS is the component of applied stress resolved along the slip plane and in the slip direction necessary to begin plastic deformation (dislocation motion/slip)."
    },
    {
        question: "In an intrinsic semiconductor at room temperature, the number of electrons in the conduction band is:",
        options: ["Greater than the number of holes", "Less than the number of holes", "Equal to the number of holes", "Zero", "Infinite"],
        correctIndex: 2,
        explanation: "In pure (intrinsic) semiconductors, every electron that jumps to the conduction band leaves behind exactly one hole in the valence band. Therefore, n = p."
    },
    {
        question: "Which heat treatment process involves heating steel into the austenite region and cooling it in still air?",
        options: ["Full Annealing", "Normalizing", "Quenching", "Spheroidizing", "Tempering"],
        correctIndex: 1,
        explanation: "Normalizing cools the steel in air, which is faster than furnace cooling (annealing). It results in a finer pearlite structure, increasing strength and toughness."
    },
    {
        question: "Corrosion inside a narrow gap between two joined metal parts is specifically known as:",
        options: ["Galvanic corrosion", "Uniform corrosion", "Crevice corrosion", "Pitting", "Erosion"],
        correctIndex: 2,
        explanation: "Crevice corrosion occurs in narrow spaces where stagnant fluid is trapped, leading to localized oxygen depletion and an aggressive acidic environment."
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let userAnswers = new Array(quizData.length).fill(null);

// DOM Elements
const questionText = document.getElementById('question-text');
const optionsGrid = document.getElementById('options-grid');
const feedbackPanel = document.getElementById('feedback-panel');
const feedbackHeader = document.getElementById('feedback-header');
const feedbackText = document.getElementById('feedback-text');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const quizView = document.getElementById('quiz-view');
const resultsView = document.getElementById('results-view');
const scoreCircle = document.getElementById('score-circle');
const resultsMessage = document.getElementById('results-message');
const reviewList = document.getElementById('review-list');

function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers.fill(null);
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    feedbackPanel.classList.remove('show');
    nextBtn.classList.add('hidden');

    const q = quizData[currentQuestionIndex];
    questionText.textContent = `${currentQuestionIndex + 1}. ${q.question}`;

    // Update progress
    progressText.textContent = `Q ${currentQuestionIndex + 1} / ${quizData.length}`;
    progressBar.style.width = `${((currentQuestionIndex) / quizData.length) * 100}%`;

    // Render options
    optionsGrid.innerHTML = '';
    q.options.forEach((optText, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = String.fromCharCode(65 + index) + ". " + optText;
        btn.onclick = () => selectOption(index, btn);
        optionsGrid.appendChild(btn);
    });
}

function selectOption(selectedIndex, btnEl) {
    if (answered) return;
    answered = true;
    userAnswers[currentQuestionIndex] = selectedIndex;

    const q = quizData[currentQuestionIndex];
    const buttons = optionsGrid.children;

    Array.from(buttons).forEach(btn => btn.disabled = true);

    const isCorrect = selectedIndex === q.correctIndex;

    if (isCorrect) {
        score++;
        btnEl.classList.add('correct');
        showFeedback(true, q.explanation);
    } else {
        btnEl.classList.add('wrong');
        buttons[q.correctIndex].classList.add('correct'); // Highlight actual answer
        showFeedback(false, q.explanation);
    }

    nextBtn.textContent = currentQuestionIndex === quizData.length - 1 ? "Finish Exam" : "Next Question";
    nextBtn.classList.remove('hidden');
}

function showFeedback(isCorrect, explanation) {
    feedbackPanel.style.backgroundColor = isCorrect ? 'var(--correct-bg)' : 'var(--wrong-bg)';
    feedbackPanel.style.borderLeft = `4px solid ${isCorrect ? 'var(--correct)' : 'var(--wrong)'}`;

    feedbackHeader.innerHTML = isCorrect ?
        `<span style="color: var(--correct)">✅ Correct!</span>` :
        `<span style="color: var(--wrong)">❌ Incorrect</span>`;

    feedbackText.textContent = explanation;
    feedbackPanel.classList.add('show');
}

function handleNext() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizView.classList.add('hidden');
    resultsView.classList.remove('hidden');

    const percentage = Math.round((score / quizData.length) * 100);
    scoreCircle.textContent = `${percentage}%`;

    if (percentage >= 80) {
        scoreCircle.style.borderColor = 'var(--correct)';
        scoreCircle.style.color = 'var(--correct)';
        resultsMessage.textContent = "Excellent work! You are highly prepared for the exam.";
    } else if (percentage >= 60) {
        scoreCircle.style.borderColor = '#f59e0b'; // warning yellow
        scoreCircle.style.color = '#f59e0b';
        resultsMessage.textContent = "Good effort. Review your mistakes to secure a top grade.";
    } else {
        scoreCircle.style.borderColor = 'var(--wrong)';
        scoreCircle.style.color = 'var(--wrong)';
        resultsMessage.textContent = "More study required. Carefully read the explanations below.";
    }

    generateReview();
}

function generateReview() {
    reviewList.innerHTML = '<h3>Exam Review Log</h3><br>';
    quizData.forEach((q, i) => {
        const userChoice = userAnswers[i];

        // If user choice matches correct index strictly
        const isCorrect = userChoice === q.correctIndex;

        const reviewDiv = document.createElement('div');
        reviewDiv.className = `review-item ${isCorrect ? 'correct-review' : ''}`;

        let html = `<strong>Q${i + 1}: ${q.question}</strong><br>`;
        if (!isCorrect) {
            html += `<span style="color: var(--wrong)">Your Answer: ${userChoice !== null ? q.options[userChoice] : 'Skipped'}</span><br>`;
        }
        html += `<span style="color: var(--correct)">Correct Answer: ${q.options[q.correctIndex]}</span><br>`;
        html += `<p style="margin-top: 8px; color: var(--text-muted); font-size: 0.95rem;"><em>${q.explanation}</em></p>`;

        reviewDiv.innerHTML = html;
        reviewList.appendChild(reviewDiv);
    });
}

function toggleReview() {
    reviewList.classList.toggle('hidden');
}

function shareResult() {
    const percentage = Math.round((score / quizData.length) * 100);
    const text = `I just scored ${percentage}% on the MSE 201 Mock Exam! Think you can do better?`;

    if (navigator.share) {
        navigator.share({
            title: 'MSE 201 Mock Exam Result',
            text: text,
            url: window.location.href
        }).catch((error) => console.log('Error sharing', error));
    } else {
        navigator.clipboard.writeText(text).then(() => {
            alert("Result copied to clipboard!");
        });
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initQuiz);
