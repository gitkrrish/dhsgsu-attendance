// University Data: School -> Department -> Program (Stream) -> Semesters
const universityData = {
    "School of Applied Sciences (SAS)": {
        "Department of Anthropology": {
            "B.A. / B.Sc. (Anthropology)": 6,
            "M.A. / M.Sc. (Anthropology)": 4,
            "Ph.D. (Anthropology)": 6
        },
        "Department of Criminology and Forensic Sciences": {
            "B.A. / B.Sc. (Criminology)": 6,
            "M.A. / M.Sc. (Criminology)": 4,
            "M.Sc. (Forensic Science)": 4,
            "Ph.D. (Criminology)": 6
        },
        "Department of General and Applied Geography": {
            "B.A. / B.Sc. (Geography)": 6,
            "M.A. / M.Sc. (Geography)": 4,
            "Ph.D. (Geography)": 6
        }
    },
    "School of Arts and Information Sciences (AIS)": {
        "Department of Library Science": {
            "B.Lib.I.Sc.": 2,
            "M.Lib.I.Sc.": 2,
            "Ph.D. (Library Science)": 6
        },
        "Department of Music": {
            "B.A. (Music)": 6,
            "M.A. (Music)": 4,
            "Ph.D. (Music)": 6
        },
        "Department of Communication & Journalism": {
            "B.J. (Bachelor of Journalism)": 2,
            "M.J. (Master of Journalism)": 2,
            "Ph.D. (Journalism)": 6
        },
        "Department of Fine Arts and Performing Arts": {
            "B.F.A.": 8,
            "M.F.A.": 4,
            "Ph.D. (Fine Arts)": 6
        }
    },
    "School of Biological Sciences (SBS)": {
        "Department of Botany": {
            "B.Sc. (Botany)": 6,
            "M.Sc. (Botany)": 4,
            "Ph.D. (Botany)": 6
        },
        "Department of Zoology": {
            "B.Sc. (Zoology)": 6,
            "M.Sc. (Zoology)": 4,
            "Ph.D. (Zoology)": 6
        },
        "Department of Bio-Technology": {
            "B.Sc. (Bio-Technology-Zoology-Chemistry)": 6,
            "M.Sc. (Bio-Technology)": 4,
            "Ph.D. (Bio-Technology)": 6
        },
        "Department of Micro-Biology": {
            "B.Sc. (Micro-Biology)": 6,
            "M.Sc. (Micro-Biology)": 4,
            "Ph.D. (Micro-Biology)": 6
        }
    },
    "School of Commerce and Management (SCM)": {
        "Department of Commerce": {
            "B.Com": 6,
            "M.Com": 4,
            "Ph.D. (Commerce)": 6
        },
        "Department of Management Studies": {
            "BBA": 6,
            "MBA": 4,
            "Ph.D. (Management)": 6
        }
    },
    "School of Chemical Sciences (SCS)": {
        "Department of Chemistry": {
            "B.Sc. (Chemistry)": 6,
            "M.Sc. (Chemistry)": 4,
            "Ph.D. (Chemistry)": 6
        }
    },
    "School of Educational Studies (SES)": {
        "Department of Education": {
            "B.Ed.": 4,
            "M.Ed.": 4,
            "Ph.D. (Education)": 6
        },
        "Department of Yoga Education": {
            "B.A. / B.Sc. (Yogic Science)": 6,
            "M.A. / M.Sc. (Yogic Science)": 4,
            "Ph.D. (Yogic Science)": 6
        },
        "Department of Physical Education": {
            "B.P.Ed.": 4,
            "M.P.Ed.": 4,
            "Ph.D. (Physical Education)": 6
        }
    },
    "School of Engineering and Technology (EAT)": {
        "Department of Pharmaceutical Sciences": {
            "B.Pharm": 8,
            "M.Pharm": 4,
            "Ph.D. (Pharmacy)": 6
        },
        "Department of Applied Geology": {
            "B.Tech (Applied Geology)": 8,
            "M.Tech (Applied Geology)": 4,
            "Ph.D. (Applied Geology)": 6
        },
        "Institute of Engineering and Technology": {
            "B.Tech (Aeronautical Engg)": 8,
            "B.Tech (Computer Science & Engg)": 8,
            "B.Tech (Electronics & Comm. Engg)": 8,
            "B.Tech (Fashion & Apparel Engg)": 8,
            "B.Tech (Food Technology)": 8,
            "B.Tech (Dairy Engg)": 8
        }
    },
    "School of Humanities and Social Sciences (HSS)": {
        "Department of Sociology and Social Work": {
            "B.A. (Sociology)": 6,
            "M.A. (Sociology)": 4,
            "MSW": 4,
            "Ph.D. (Sociology)": 6
        },
        "Department of Psychology": {
            "B.A. (Psychology)": 6,
            "M.A. (Psychology)": 4,
            "Ph.D. (Psychology)": 6
        },
        "Department of Economics": {
            "B.A. (Economics)": 6,
            "M.A. (Economics)": 4,
            "Ph.D. (Economics)": 6
        },
        "Department of History": {
            "B.A. (History)": 6,
            "M.A. (History)": 4,
            "Ph.D. (History)": 6
        },
        "Department of Political Science and Public Administration": {
            "B.A. (Pol. Sci.)": 6,
            "M.A. (Pol. Sci.)": 4,
            "M.A. (Public Admin)": 4,
            "Ph.D. (Pol. Sci.)": 6
        }
    },
    "School of Languages (SOL)": {
        "Department of English and European Language": {
            "B.A. (English)": 6,
            "M.A. (English)": 4,
            "Ph.D. (English)": 6
        },
        "Department of Hindi": {
            "B.A. (Hindi)": 6,
            "M.A. (Hindi)": 4,
            "Ph.D. (Hindi)": 6
        },
        "Department of Sanskrit": {
            "B.A. (Sanskrit)": 6,
            "M.A. (Sanskrit)": 4,
            "Ph.D. (Sanskrit)": 6
        }
    },
    "School of Law (SAL)": {
        "Department of Law": {
            "B.A. LL.B. (Hons)": 10,
            "LL.B.": 6,
            "LL.M.": 4,
            "Ph.D. (Law)": 6
        }
    },
    "School of Mathematical and Physical Sciences (MPS)": {
        "Department of Mathematics and Statistics": {
            "B.Sc. (Maths)": 6,
            "M.Sc. (Maths)": 4,
            "Ph.D. (Maths)": 6
        },
        "Department of Physics": {
            "B.Sc. (Physics)": 6,
            "M.Sc. (Physics)": 4,
            "Ph.D. (Physics)": 6
        },
        "Department of Computer Science and Applications": {
            "BCA": 6,
            "MCA": 4,
            "Ph.D. (Computer Science)": 6
        },
        "Department of Vedic Studies": {
            "B.A. (Vedic Studies)": 6,
            "M.A. (Vedic Studies)": 4
        }
    }
};

class CustomSelect {
    constructor(nativeSelect) {
        this.nativeSelect = nativeSelect;
        this.wrapper = null;
        this.trigger = null;
        this.optionsContainer = null;

        this.init();
    }

    init() {
        // Create Wrapper
        this.wrapper = document.createElement('div');
        this.wrapper.className = 'select-box';
        // Check if wrapper already exists (re-initialization safeguard)
        if (this.nativeSelect.parentNode.classList.contains('select-box')) {
            this.wrapper = this.nativeSelect.parentNode;
            this.wrapper.innerHTML = ''; // Start clean
        } else {
            this.nativeSelect.parentNode.insertBefore(this.wrapper, this.nativeSelect);
        }

        this.wrapper.appendChild(this.nativeSelect); // Move native select inside

        // Create Trigger (The button)
        this.trigger = document.createElement('div');
        this.trigger.className = 'select-trigger';
        this.updateTriggerText();
        this.wrapper.appendChild(this.trigger);

        // Create Options Container
        this.optionsContainer = document.createElement('div');
        this.optionsContainer.className = 'options-container';
        this.wrapper.appendChild(this.optionsContainer);

        // Build Options
        this.buildOptions();

        // Events
        this.trigger.addEventListener('click', (e) => {
            if (this.nativeSelect.disabled) return;
            e.stopPropagation();
            this.toggle();
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.wrapper.contains(e.target)) {
                this.close();
            }
        });
    }

    updateTriggerText() {
        const text = this.nativeSelect.options[this.nativeSelect.selectedIndex]?.text || 'Select';
        this.trigger.innerHTML = `<span>${text}</span> <i class="fa-solid fa-chevron-down"></i>`;
        this.updateState();
    }

    buildOptions() {
        this.optionsContainer.innerHTML = ''; // Clear existing

        // Loop through native options
        for (let i = 0; i < this.nativeSelect.options.length; i++) {
            const nativeOpt = this.nativeSelect.options[i];

            // Skip disabled placeholder "Select"
            if (nativeOpt.disabled && nativeOpt.value === "") continue;

            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.textContent = nativeOpt.text;
            optionDiv.dataset.value = nativeOpt.value;

            if (nativeOpt.selected) optionDiv.classList.add('selected');

            optionDiv.addEventListener('click', () => {
                this.selectOption(nativeOpt.value, nativeOpt.text);
            });

            this.optionsContainer.appendChild(optionDiv);
        }

        this.updateState();
    }

    selectOption(value, text) {
        this.nativeSelect.value = value;
        this.updateTriggerText();

        // Highlight logic
        this.optionsContainer.querySelectorAll('.option').forEach(el => el.classList.remove('selected'));
        const newSelected = Array.from(this.optionsContainer.children).find(el => el.dataset.value === value);
        if (newSelected) newSelected.classList.add('selected');

        this.close();

        // Trigger generic change event so other scripts know
        this.nativeSelect.dispatchEvent(new Event('change'));
    }

    toggle() {
        if (this.nativeSelect.disabled) return;
        this.optionsContainer.classList.toggle('active');
        this.trigger.classList.toggle('active');

        // Close others
        document.querySelectorAll('.select-trigger').forEach(el => {
            if (el !== this.trigger) el.classList.remove('active');
        });
        document.querySelectorAll('.options-container').forEach(el => {
            if (el !== this.optionsContainer) el.classList.remove('active');
        });
    }

    close() {
        this.optionsContainer.classList.remove('active');
        this.trigger.classList.remove('active');
    }

    // Call this when you manually change the native select's options (e.g., dynamic streams)
    refresh() {
        this.buildOptions();
        this.updateTriggerText();
    }

    updateState() {
        if (this.nativeSelect.disabled) {
            this.trigger.classList.add('disabled');
        } else {
            this.trigger.classList.remove('disabled');
        }
    }
}

// Main App Logic
document.addEventListener('DOMContentLoaded', () => {
    // Selects
    const elSchool = document.getElementById('school');
    const elDepartment = document.getElementById('department');
    const elProgram = document.getElementById('program');
    const elSemester = document.getElementById('semester');

    // Initialize Schools
    for (const school in universityData) {
        const opt = document.createElement('option');
        opt.value = school;
        opt.textContent = school;
        elSchool.appendChild(opt);
    }

    // Convert to Custom Selects
    const compSchool = new CustomSelect(elSchool);
    const compDepartment = new CustomSelect(elDepartment);
    const compProgram = new CustomSelect(elProgram);
    const compSemester = new CustomSelect(elSemester);

    // Event 1: School Changed -> Update Department
    elSchool.addEventListener('change', () => {
        const schoolName = elSchool.value;
        const departments = universityData[schoolName];

        // Reset Department & Program & Semester
        elDepartment.innerHTML = '<option value="" disabled selected>Select Department</option>';
        elDepartment.disabled = true;
        elProgram.innerHTML = '<option value="" disabled selected>Select Program</option>';
        elProgram.disabled = true;
        elSemester.innerHTML = '<option value="" disabled selected>Select Sem</option>';
        elSemester.disabled = true;

        if (departments) {
            elDepartment.disabled = false;
            for (const dept in departments) {
                const opt = document.createElement('option');
                opt.value = dept;
                opt.textContent = dept;
                elDepartment.appendChild(opt);
            }
        }

        compDepartment.refresh();
        compProgram.refresh();
        compSemester.refresh();
    });

    // Event 2: Department Changed -> Update Program
    elDepartment.addEventListener('change', () => {
        const schoolName = elSchool.value;
        const deptName = elDepartment.value;
        const programs = universityData[schoolName]?.[deptName];

        // Reset Program & Semester
        elProgram.innerHTML = '<option value="" disabled selected>Select Program</option>';
        elProgram.disabled = true;
        elSemester.innerHTML = '<option value="" disabled selected>Select Sem</option>';
        elSemester.disabled = true;

        if (programs) {
            elProgram.disabled = false;
            for (const prog in programs) {
                const opt = document.createElement('option');
                opt.value = prog;
                opt.textContent = prog;
                elProgram.appendChild(opt);
            }
        }

        compProgram.refresh();
        compSemester.refresh();
    });

    // Event 3: Program Changed -> Update Semester
    elProgram.addEventListener('change', () => {
        const schoolName = elSchool.value;
        const deptName = elDepartment.value;
        const progName = elProgram.value;
        // The data stores semester count directly: { "B.Sc": 6 }
        const semesterCount = universityData[schoolName]?.[deptName]?.[progName];

        // Reset Semester
        elSemester.innerHTML = '<option value="" disabled selected>Select Sem</option>';
        elSemester.disabled = true;

        if (semesterCount) {
            elSemester.disabled = false;
            for (let i = 1; i <= semesterCount; i++) {
                const opt = document.createElement('option');
                opt.value = i;
                opt.textContent = `Semester ${i}`;
                elSemester.appendChild(opt);
            }
        }

        // REFRESH Custom UI
        compSemester.refresh();
    });

    // Form Submission & Prank Logic
    const form = document.getElementById('attendance-form');
    const submitBtn = document.getElementById('submit-btn');
    const prankVideo = document.getElementById('prank-video');
    const prankContainer = document.getElementById('prank-container');
    const prankCard = document.querySelector('.prank-card');

    // Share Elements
    const shareToggleBtn = document.getElementById('share-toggle-btn');
    const shareModal = document.getElementById('share-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const copyLinkBtn = document.getElementById('copy-link-btn');
    const nativeShareBtn = document.getElementById('native-share-btn');

    const SITE_URL = "https://dhsgsu-attendance.vercel.app/";

    // Handle Form Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Native validation check
        if (!elSchool.value || !elDepartment.value || !elProgram.value || !elSemester.value || !document.getElementById('student-name').value || !document.getElementById('roll-no').value) {
            alert("Please fill in all details.");
            return;
        }

        // Loading State
        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').textContent = "Verifying...";
        submitBtn.querySelector('.loader').style.display = 'block';

        setTimeout(() => {
            // SHOW PRANK
            prankContainer.classList.remove('hidden');

            // Trigger Confetti (Bonus Scaling)
            if (window.confetti) {
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#800000', '#FFD700', '#ffffff'] // University colors
                });
            }

            // Play Video
            if (prankVideo) {
                prankVideo.volume = 1.0;
                prankVideo.play().catch(e => console.warn("Auto-play blocked", e));
            }

            // Fullscreen attempt (Optional, can be annoying if overused)
            /*
            try {
                if (document.documentElement.requestFullscreen) {
                    document.documentElement.requestFullscreen();
                }
            } catch (err) {
                console.log("FS blocked");
            }
            */

        }, 1500); // 1.5s Fake Delay
    });

    // Share Button Logic
    shareToggleBtn.addEventListener('click', () => {
        // Stop Video
        if (prankVideo) prankVideo.pause();

        // Fade out Card
        prankCard.classList.add('faded');

        // Show Modal
        shareModal.classList.remove('hidden');
    });

    // Close Modal Logic
    closeModalBtn.addEventListener('click', () => {
        shareModal.classList.add('hidden');
        prankCard.classList.remove('faded');
        // Resume video? User said "video must stop", keeping it paused creates a moment to talk. 
        // Or we can auto-play. Let's keep it paused as per "stop".
    });

    // Copy Link Logic
    copyLinkBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(SITE_URL).then(() => {
            const originalText = copyLinkBtn.innerHTML;
            copyLinkBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
            copyLinkBtn.style.borderColor = '#22c55e';
            copyLinkBtn.style.color = '#22c55e';

            setTimeout(() => {
                copyLinkBtn.innerHTML = originalText;
                copyLinkBtn.style.borderColor = '';
                copyLinkBtn.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    });

    // Native Share Logic (Link + QR Image)
    nativeShareBtn.addEventListener('click', async () => {
        const originalText = nativeShareBtn.innerHTML;
        nativeShareBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Preparing...';

        try {
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&format=png&data=${encodeURIComponent(SITE_URL)}`;

            // Fetch the image as a blob
            const response = await fetch(qrUrl);
            const blob = await response.blob();
            const file = new File([blob], 'attendance-prank-qr.png', { type: 'image/png' });

            // Check if sharing files is supported
            if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    title: 'DHSGSU Student Portal',
                    text: 'Mark your attendance here! 👇',
                    url: SITE_URL,
                    files: [file]
                });
            } else {
                // Fallback: Share URL only
                if (navigator.share) {
                    await navigator.share({
                        title: 'DHSGSU Student Portal',
                        text: 'Mark your attendance here! 👇',
                        url: SITE_URL
                    });
                } else {
                    // Fallback to clipboard if share not supported at all
                    throw new Error("Web Share API not supported");
                }
            }
        } catch (err) {
            console.warn('Share failed:', err);
            // Fallback UI feedback
            nativeShareBtn.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Not Supported';
            setTimeout(() => {
                nativeShareBtn.innerHTML = originalText;
                // If native share fails, helpfully copy the link instead? 
                // Let's just let them use the Copy Link button.
            }, 2000);
            return; // Exit
        }

        // Reset button on success (or manual cancel of native dialog)
        nativeShareBtn.innerHTML = originalText;
    });

});
