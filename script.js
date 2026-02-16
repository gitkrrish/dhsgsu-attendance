// University Course Data (Simplified for just Semester counts)
const courseData = {
    "BCA": { semesters: 6 },
    "MCA": { semesters: 4 },
    "MSC_AI": { semesters: 4 }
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
        this.nativeSelect.parentNode.insertBefore(this.wrapper, this.nativeSelect);
        this.wrapper.appendChild(this.nativeSelect); // Move native select inside

        // Create Trigger (The button)
        this.trigger = document.createElement('div');
        this.trigger.className = 'select-trigger';
        this.trigger.innerHTML = `<span>${this.nativeSelect.options[this.nativeSelect.selectedIndex]?.text || 'Select'}</span> <i class="fa-solid fa-chevron-down"></i>`;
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
        this.trigger.querySelector('span').textContent = text;

        // Highlight logic
        this.optionsContainer.querySelectorAll('.option').forEach(el => el.classList.remove('selected'));
        const newSelected = Array.from(this.optionsContainer.children).find(el => el.dataset.value === value);
        if (newSelected) newSelected.classList.add('selected');

        this.close();

        // Trigger generic change event so other scripts know
        this.nativeSelect.dispatchEvent(new Event('change'));
    }

    toggle() {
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
        this.trigger.querySelector('span').textContent = this.nativeSelect.options[this.nativeSelect.selectedIndex]?.text || 'Select';
        this.updateState();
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
    const elStream = document.getElementById('stream');
    const elSemester = document.getElementById('semester');

    // Convert to Custom Selects
    const compStream = new CustomSelect(elStream);
    const compSemester = new CustomSelect(elSemester);

    // Event 1: Stream Changed -> Update Semester
    elStream.addEventListener('change', () => {
        const stream = elStream.value;
        const data = courseData[stream];

        // Reset Semester
        elSemester.innerHTML = '<option value="" disabled selected>Select Sem</option>';
        elSemester.disabled = true;

        if (data) {
            elSemester.disabled = false;
            for (let i = 1; i <= data.semesters; i++) {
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

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Native validation check
        if (!elStream.value || !elSemester.value || !document.getElementById('student-name').value || !document.getElementById('roll-no').value) {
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

            // Play Video
            if (prankVideo) {
                prankVideo.volume = 1.0;
                prankVideo.play().catch(e => console.warn("Auto-play blocked", e));
            }

            // Fullscreen attempt
            try {
                if (document.documentElement.requestFullscreen) {
                    document.documentElement.requestFullscreen();
                }
            } catch (err) {
                console.log("FS blocked");
            }

        }, 1500); // 1.5s Fake Delay
    });
});
