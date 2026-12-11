'use strict';

/**
 * ศูนย์รวมสื่อการเรียนการสอนออนไลน์
 * Complete curriculum directory (3 subjects, 20 chapters),
 * real-time filtering/search, localStorage study progress tracker,
 * clipboard copy with toast notifications, and hero particle/orbit canvas.
 */

const STORAGE_KEYS = {
  completed: 'suwansa_portal_completed_v1',
  openInNewTab: 'suwansa_portal_newtab_v1',
};

const SUBJECTS = [
  {
    id: 'physics-m4',
    categoryLabel: 'หมวดที่ 1',
    name: 'วิชา ฟิสิกส์ 1',
    shortName: 'ฟิสิกส์ 1',
    grade: 'ระดับชั้น ม.4',
    shortGrade: 'ม.4',
    description: 'ปูพื้นฐานการวัดปริมาณทางฟิสิกส์ การเคลื่อนที่แนวตรง และกฎการเคลื่อนที่ของนิวตัน',
    themeClass: 'subject-theme-physics',
    icon: './assets/images/subject-physics.svg',
  },
  {
    id: 'astronomy-m6',
    categoryLabel: 'หมวดที่ 2',
    name: 'วิชา ดาราศาสตร์ / วิทยาศาสตร์โลกและอวกาศ',
    shortName: 'ดาราศาสตร์ / โลกและอวกาศ',
    grade: 'ระดับชั้น ม.6',
    shortGrade: 'ม.6',
    description: 'สำรวจเอกภพ ดาวฤกษ์ ระบบสุริยะ เทคโนโลยีอวกาศ โครงสร้างโลก ธรณีวิทยา และอุตุนิยมวิทยา',
    themeClass: 'subject-theme-astronomy',
    icon: './assets/images/subject-astronomy.svg',
  },
  {
    id: 'physical-science-m5',
    categoryLabel: 'หมวดที่ 3',
    name: 'วิชา วิทยาศาสตร์กายภาพ 2 (ฟิสิกส์)',
    shortName: 'วิทยาศาสตร์กายภาพ 2',
    grade: 'ระดับชั้น ม.5',
    shortGrade: 'ม.5',
    description: 'เรียนรู้การเคลื่อนที่ แรงในธรรมชาติ พลังงาน คลื่นกล เสียง แสงสี และคลื่นแม่เหล็กไฟฟ้า',
    themeClass: 'subject-theme-physical-science',
    icon: './assets/images/subject-physical-science.svg',
  },
];

const CHAPTERS = [
  // หมวดที่ 1: วิชา ฟิสิกส์ 1 (ระดับชั้น ม.4)
  {
    id: 'physics-m4-ch1',
    subjectId: 'physics-m4',
    chapterNumber: 1,
    title: 'ฟิสิกส์ 1 บทที่ 1 การวัดและรายงานผลการวัดปริมาณทางฟิสิกส์',
    summary: 'ทำความเข้าใจระบบหน่วย SI เลขนัยสำคัญ ความคลาดเคลื่อน และการบันทึกผลการวัดทางวิทยาศาสตร์',
    keywords: ['การวัด', 'หน่วย', 'เลขนัยสำคัญ', 'ความคลาดเคลื่อน', 'ปริมาณทางฟิสิกส์', 'ม.4'],
    icon: './assets/images/phys-ch1-measurement.svg',
    url: 'https://suwansa-datraksa.github.io/physics/M4/Chapter1/',
  },
  {
    id: 'physics-m4-ch2',
    subjectId: 'physics-m4',
    chapterNumber: 2,
    title: 'ฟิสิกส์ 1 บทที่ 2 การเคลื่อนที่แนวตรง',
    summary: 'ศึกษาการกระจัด ความเร็ว ความเร่ง กราฟการเคลื่อนที่ และสมการการเคลื่อนที่ด้วยความเร่งคงตัว',
    keywords: ['การเคลื่อนที่แนวตรง', 'ระยะทาง', 'การกระจัด', 'ความเร็ว', 'ความเร่ง', 'กราฟ'],
    icon: './assets/images/phys-ch2-linear-motion.svg',
    url: 'https://suwansa-datraksa.github.io/physics/M4/Chapter2/',
  },
  {
    id: 'physics-m4-ch3',
    subjectId: 'physics-m4',
    chapterNumber: 3,
    title: 'ฟิสิกส์ 1 บทที่ 3 แรงและกฎการเคลื่อนที่',
    summary: 'วิเคราะห์แรงลัพธ์ แผนภาพวัตถุอิสระ กฎทั้ง 3 ข้อของนิวตัน และแรงเสียดทาน',
    keywords: ['แรง', 'กฎการเคลื่อนที่', 'นิวตัน', 'แรงเสียดทาน', 'มวล', 'น้ำหนัก'],
    icon: './assets/images/phys-ch3-forces-newton.svg',
    url: 'https://suwansa-datraksa.github.io/physics/M4/Chapter3/',
  },

  // หมวดที่ 2: วิชา ดาราศาสตร์ / วิทยาศาสตร์โลกและอวกาศ (ระดับชั้น ม.6)
  {
    id: 'astronomy-m6-ch1',
    subjectId: 'astronomy-m6',
    chapterNumber: 1,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 1 เอกภพและกาแล็กซี',
    summary: 'เรียนรู้ทฤษฎีบิกแบง วิวัฒนาการของเอกภพ และโครงสร้างองค์ประกอบของกาแล็กซี',
    keywords: ['เอกภพ', 'กาแล็กซี', 'บิกแบง', 'ทางช้างเผือก', 'อวกาศ', 'ม.6'],
    icon: './assets/images/astro-ch1-universe-galaxy.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter1/',
  },
  {
    id: 'astronomy-m6-ch2',
    subjectId: 'astronomy-m6',
    chapterNumber: 2,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 2 ดาวฤกษ์',
    summary: 'ศึกษาสมบัติของดาวฤกษ์ ความส่องสว่าง สี อุณหภูมิผิว และวัฏจักรชีวิตของดาวฤกษ์',
    keywords: ['ดาวฤกษ์', 'โชติมาตร', 'สเปกตรัม', 'วิวัฒนาการดาว', 'เนบิวลา'],
    icon: './assets/images/astro-ch2-stars.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter2/',
  },
  {
    id: 'astronomy-m6-ch3',
    subjectId: 'astronomy-m6',
    chapterNumber: 3,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 3 ระบบสุริยะ',
    summary: 'สำรวจกำเนิดระบบสุริยะ ดวงอาทิตย์ ดาวเคราะห์ชั้นใน-ชั้นนอก และวัตถุขนาดเล็กในระบบสุริยะ',
    keywords: ['ระบบสุริยะ', 'ดวงอาทิตย์', 'ดาวเคราะห์', 'วงโคจร', 'ดาวหาง'],
    icon: './assets/images/astro-ch3-solar-system.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter3/',
  },
  {
    id: 'astronomy-m6-ch4',
    subjectId: 'astronomy-m6',
    chapterNumber: 4,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 4 เทคโนโลยีอวกาศและการประยุกต์ใช้',
    summary: 'รู้จักกล้องโทรทรรศน์ ดาวเทียม ยานอวกาศ และการนำเทคโนโลยีอวกาศมาใช้ในชีวิตประจำวัน',
    keywords: ['เทคโนโลยีอวกาศ', 'ดาวเทียม', 'จรวด', 'กล้องโทรทรรศน์', 'สำรวจอวกาศ'],
    icon: './assets/images/astro-ch4-space-tech.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter4/',
  },
  {
    id: 'astronomy-m6-ch5',
    subjectId: 'astronomy-m6',
    chapterNumber: 5,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 5 โครงสร้างโลก',
    summary: 'เจาะลึกชั้นเปลือกโลก เนื้อโลก แก่นโลก และหลักฐานจากคลื่นไหวสะเทือน',
    keywords: ['โครงสร้างโลก', 'เปลือกโลก', 'เนื้อโลก', 'แก่นโลก', 'ธรณีภาค'],
    icon: './assets/images/astro-ch5-earth-structure.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter5/',
  },
  {
    id: 'astronomy-m6-ch6',
    subjectId: 'astronomy-m6',
    chapterNumber: 6,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 6 การแปรสัณฐานของแผ่นธรณี',
    summary: 'เข้าใจแนวคิดทวีปเลื่อน การแผ่ขยายพื้นสมุทร และลักษณะขอบเขตของแผ่นธรณี',
    keywords: ['แผ่นธรณี', 'การแปรสัณฐาน', 'ทวีปเลื่อน', 'ภูเขาไฟ', 'ร่องลึกก้นสมุทร'],
    icon: './assets/images/astro-ch6-plate-tectonics.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter6/',
  },
  {
    id: 'astronomy-m6-ch7',
    subjectId: 'astronomy-m6',
    chapterNumber: 7,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 7 ธรณีพิบัติภัย',
    summary: 'ศึกษาสาเหตุ ผลกระทบ และแนวทางเฝ้าระวังแผ่นดินไหว ภูเขาไฟระเบิด และสึนามิ',
    keywords: ['ธรณีพิบัติภัย', 'แผ่นดินไหว', 'ภูเขาไฟระเบิด', 'สึนามิ', 'ภัยพิบัติ'],
    icon: './assets/images/astro-ch7-geohazards.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter7/',
  },
  {
    id: 'astronomy-m6-ch8',
    subjectId: 'astronomy-m6',
    chapterNumber: 8,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 8 การเกิดลมฟ้าอากาศและภูมิอากาศ',
    summary: 'อธิบายการหมุนเวียนของอากาศบนโลก กระแสลม ความชื้น เมฆ หยาดน้ำฟ้า และเขตภูมิอากาศ',
    keywords: ['ลมฟ้าอากาศ', 'ภูมิอากาศ', 'ความกดอากาศ', 'ลม', 'มรสุม', 'บรรยากาศ'],
    icon: './assets/images/astro-ch8-weather-climate.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter8/',
  },
  {
    id: 'astronomy-m6-ch9',
    subjectId: 'astronomy-m6',
    chapterNumber: 9,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 9 การเปลี่ยนแปลงภูมิอากาศ',
    summary: 'วิเคราะห์สมดุลพลังงานของโลก ปรากฏการณ์เรือนกระจก เอลนีโญ-ลานีญา และภาวะโลกร้อน',
    keywords: ['เปลี่ยนแปลงภูมิอากาศ', 'โลกร้อน', 'เรือนกระจก', 'เอลนีโญ', 'ลานีญา'],
    icon: './assets/images/astro-ch9-climate-change.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter9/',
  },
  {
    id: 'astronomy-m6-ch10',
    subjectId: 'astronomy-m6',
    chapterNumber: 10,
    title: 'วิทยาศาสตร์โลก และอวกาศ บทที่ 10 ข้อมูลสารสนเทศทางอุตุนิยมวิทยากับการใช้ประโยชน์',
    summary: 'เรียนรู้การอ่านแผนที่อากาศ ภาพถ่ายดาวเทียม และเรดาร์ตรวจอากาศเพื่อพยากรณ์อากาศ',
    keywords: ['อุตุนิยมวิทยา', 'พยากรณ์อากาศ', 'แผนที่อากาศ', 'เรดาร์', 'ความกดอากาศ'],
    icon: './assets/images/astro-ch10-meteorology-data.svg',
    url: 'https://suwansa-datraksa.github.io/astronomy/M6/Chapter10/',
  },

  // หมวดที่ 3: วิชา วิทยาศาสตร์กายภาพ 2 (ฟิสิกส์) (ระดับชั้น ม.5)
  {
    id: 'physical-science-m5-ch1',
    subjectId: 'physical-science-m5',
    chapterNumber: 1,
    title: 'วิทยาศาสตร์กายภาพ 2 บทที่ 1 การเคลื่อนที่และแรง',
    summary: 'ศึกษาอัตราเร็ว ความเร็ว ความเร่ง และการเปลี่ยนแปลงสภาพการเคลื่อนที่เมื่อมีแรงกระทำ',
    keywords: ['การเคลื่อนที่', 'แรง', 'อัตราเร็ว', 'ความเร็ว', 'ความเร่ง', 'ม.5'],
    icon: './assets/images/psci-ch1-motion-force.svg',
    url: 'https://suwansa-datraksa.github.io/physical_science/M5/Chapter1/',
  },
  {
    id: 'physical-science-m5-ch2',
    subjectId: 'physical-science-m5',
    chapterNumber: 2,
    title: 'วิทยาศาสตร์กายภาพ 2 บทที่ 2 แรงในธรรมชาติ',
    summary: 'ทำความรู้จักแรงโน้มถ่วง แรงแม่เหล็ก แรงไฟฟ้า แรงนิวเคลียร์อย่างเข้มและอย่างอ่อน',
    keywords: ['แรงในธรรมชาติ', 'แรงโน้มถ่วง', 'แรงแม่เหล็ก', 'แรงไฟฟ้า', 'แรงนิวเคลียร์'],
    icon: './assets/images/psci-ch2-forces-nature.svg',
    url: 'https://suwansa-datraksa.github.io/physical_science/M5/Chapter2/',
  },
  {
    id: 'physical-science-m5-ch3',
    subjectId: 'physical-science-m5',
    chapterNumber: 3,
    title: 'วิทยาศาสตร์กายภาพ 2 บทที่ 3 พลังงาน',
    summary: 'เรียนรู้รูปแบบของพลังงาน การถ่ายโอนพลังงาน กฎการอนุรักษ์พลังงาน และพลังงานทดแทน',
    keywords: ['พลังงาน', 'พลังงานจลน์', 'พลังงานศักย์', 'อนุรักษ์พลังงาน', 'พลังงานทดแทน'],
    icon: './assets/images/psci-ch3-energy.svg',
    url: 'https://suwansa-datraksa.github.io/physical_science/M5/Chapter3/',
  },
  {
    id: 'physical-science-m5-ch4',
    subjectId: 'physical-science-m5',
    chapterNumber: 4,
    title: 'วิทยาศาสตร์กายภาพ 2 บทที่ 4 ปรากฏการณ์ของคลื่นกล',
    summary: 'ศึกษาส่วนประกอบของคลื่นกล การสะท้อน การหักเห การแทรกสอด และการเลี้ยวเบน',
    keywords: ['คลื่นกล', 'ความยาวคลื่น', 'ความถี่', 'การสะท้อน', 'การหักเห', 'การแทรกสอด'],
    icon: './assets/images/psci-ch4-mechanical-waves.svg',
    url: 'https://suwansa-datraksa.github.io/physical_science/M5/Chapter4/',
  },
  {
    id: 'physical-science-m5-ch5',
    subjectId: 'physical-science-m5',
    chapterNumber: 5,
    title: 'วิทยาศาสตร์กายภาพ 2 บทที่ 5 เสียง',
    summary: 'อธิบายธรรมชาติของเสียง ความเข้มเสียง ระดับเสียง การสั่นพ้อง และปรากฏการณ์ดอปเพลอร์',
    keywords: ['เสียง', 'คลื่นเสียง', 'ระดับเสียง', 'ความถี่เสียง', 'เดซิเบล', 'ดอปเพลอร์'],
    icon: './assets/images/psci-ch5-sound.svg',
    url: 'https://suwansa-datraksa.github.io/physical_science/M5/Chapter5/',
  },
  {
    id: 'physical-science-m5-ch6',
    subjectId: 'physical-science-m5',
    chapterNumber: 6,
    title: 'วิทยาศาสตร์กายภาพ 2 บทที่ 6 แสงสี',
    summary: 'สำรวจสเปกตรัมแสงขาว การผสมแสงสี การมองเห็นสีของวัตถุ และการหักเหผ่านปริซึม',
    keywords: ['แสงสี', 'สเปกตรัม', 'ปริซึม', 'การมองเห็นสี', 'แสงขาว'],
    icon: './assets/images/psci-ch6-light-color.svg',
    url: 'https://suwansa-datraksa.github.io/physical_science/M5/Chapter6/',
  },
  {
    id: 'physical-science-m5-ch7',
    subjectId: 'physical-science-m5',
    chapterNumber: 7,
    title: 'วิทยาศาสตร์กายภาพ 2 บทที่ 7 คลื่นแม่เหล็กไฟฟ้า',
    summary: 'รู้จักสเปกตรัมคลื่นแม่เหล็กไฟฟ้าตั้งแต่คลื่นวิทยุจนถึงรังสีแกมมาและการประยุกต์สื่อสาร',
    keywords: ['คลื่นแม่เหล็กไฟฟ้า', 'สเปกตรัม', 'คลื่นวิทยุ', 'ไมโครเวฟ', 'รังสีเอกซ์'],
    icon: './assets/images/psci-ch7-em-waves.svg',
    url: 'https://suwansa-datraksa.github.io/physical_science/M5/Chapter7/',
  },
];

// Application State
const state = {
  activeSubject: 'all',
  searchQuery: '',
  completedIds: new Set(),
  openInNewTab: true,
};

// DOM References
const dom = {
  curriculumContainer: document.getElementById('curriculum-container'),
  filterTabs: Array.from(document.querySelectorAll('.filter-tab')),
  mobileSubjectSelect: document.getElementById('mobile-subject-select'),
  mobileSelectDot: document.getElementById('mobile-select-dot'),
  searchInput: document.getElementById('search-input'),
  searchClear: document.getElementById('search-clear'),
  resultsCount: document.getElementById('results-count'),
  newTabToggle: document.getElementById('new-tab-toggle'),
  navCompletedCount: document.getElementById('nav-completed-count'),
  overallProgressPercent: document.getElementById('overall-progress-percent'),
  overallProgressText: document.getElementById('overall-progress-text'),
  overallProgressTrack: document.getElementById('overall-progress-track'),
  overallProgressFill: document.getElementById('overall-progress-fill'),
  resetProgressBtn: document.getElementById('reset-progress-btn'),
  progressDashboard: document.getElementById('progress-dashboard'),
  progressDetailsToggle: document.getElementById('progress-details-toggle'),
  fabBackTop: document.getElementById('fab-back-top'),
  resetModal: document.getElementById('reset-modal'),
  resetCancelBtn: document.getElementById('reset-cancel-btn'),
  resetConfirmBtn: document.getElementById('reset-confirm-btn'),
  toastContainer: document.getElementById('toast-container'),
  heroCanvas: document.getElementById('hero-canvas'),
};

const subjectMap = new Map(SUBJECTS.map((subject) => [subject.id, subject]));

/* ==========================================================================
   Storage Helpers
   ========================================================================== */

function loadStateFromStorage() {
  try {
    const rawCompleted = window.localStorage.getItem(STORAGE_KEYS.completed);
    if (rawCompleted) {
      const parsed = JSON.parse(rawCompleted);
      if (Array.isArray(parsed)) {
        const validIds = new Set(CHAPTERS.map((ch) => ch.id));
        parsed.forEach((id) => {
          if (validIds.has(id)) {
            state.completedIds.add(id);
          }
        });
      }
    }

    const rawNewTab = window.localStorage.getItem(STORAGE_KEYS.openInNewTab);
    if (rawNewTab !== null) {
      state.openInNewTab = rawNewTab === 'true';
    }
  } catch (error) {
    // Graceful fallback when localStorage is unavailable
    console.warn('Unable to read study progress from localStorage:', error);
  }
}

function saveCompletedToStorage() {
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.completed,
      JSON.stringify(Array.from(state.completedIds))
    );
  } catch (error) {
    console.warn('Unable to save study progress to localStorage:', error);
  }
}

function saveNewTabPrefToStorage() {
  try {
    window.localStorage.setItem(STORAGE_KEYS.openInNewTab, String(state.openInNewTab));
  } catch (error) {
    console.warn('Unable to save link preference to localStorage:', error);
  }
}

/* ==========================================================================
   Toast Notifications
   ========================================================================== */

function showToast(message) {
  if (!dom.toastContainer) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  const iconSvg = createSvgElement('svg', {
    class: 'toast-icon',
    viewBox: '0 0 24 24',
    width: '18',
    height: '18',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2.4',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  });
  const checkPath = createSvgElement('path', { d: 'M20 6 9 17l-5-5' });
  iconSvg.appendChild(checkPath);

  const label = document.createElement('span');
  label.textContent = message;

  toast.appendChild(iconSvg);
  toast.appendChild(label);
  dom.toastContainer.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    window.setTimeout(() => {
      toast.remove();
    }, 200);
  }, 2400);
}

/* ==========================================================================
   Clipboard Utility
   ========================================================================== */

async function copyLessonUrl(url) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
      showToast('คัดลอกลิงก์แล้ว');
      return;
    }
  } catch (_err) {
    // Fall through to execCommand fallback
  }

  const tempInput = document.createElement('textarea');
  tempInput.value = url;
  tempInput.setAttribute('readonly', '');
  tempInput.style.position = 'fixed';
  tempInput.style.opacity = '0';
  document.body.appendChild(tempInput);
  tempInput.select();

  try {
    document.execCommand('copy');
    showToast('คัดลอกลิงก์แล้ว');
  } catch (_err) {
    showToast('ไม่สามารถคัดลอกลิงก์ได้');
  } finally {
    tempInput.remove();
  }
}

/* ==========================================================================
   SVG & DOM Helpers
   ========================================================================== */

function createSvgElement(tag, attributes) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attributes).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
  return el;
}

function createCheckIcon() {
  const svg = createSvgElement('svg', {
    viewBox: '0 0 24 24',
    width: '13',
    height: '13',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '3',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  });
  svg.appendChild(createSvgElement('path', { d: 'M20 6 9 17l-5-5' }));
  return svg;
}

function createExternalArrowIcon() {
  const svg = createSvgElement('svg', {
    viewBox: '0 0 24 24',
    width: '16',
    height: '16',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2.2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  });
  svg.appendChild(createSvgElement('path', { d: 'M7 17 17 7' }));
  svg.appendChild(createSvgElement('path', { d: 'M7 7h10v10' }));
  return svg;
}

function createCopyIcon() {
  const svg = createSvgElement('svg', {
    viewBox: '0 0 24 24',
    width: '18',
    height: '18',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  });
  svg.appendChild(
    createSvgElement('rect', {
      x: '9',
      y: '9',
      width: '13',
      height: '13',
      rx: '2',
      ry: '2',
    })
  );
  svg.appendChild(
    createSvgElement('path', {
      d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
    })
  );
  return svg;
}

/* ==========================================================================
   Filtering & Search
   ========================================================================== */

function matchesSearch(chapter, normalizedQuery) {
  if (!normalizedQuery) return true;

  const subject = subjectMap.get(chapter.subjectId);
  const searchableFields = [
    chapter.title,
    chapter.summary,
    `บทที่ ${chapter.chapterNumber}`,
    subject ? subject.name : '',
    subject ? subject.shortName : '',
    subject ? subject.grade : '',
    ...chapter.keywords,
  ];

  const combinedText = searchableFields.join(' ').toLowerCase();
  return combinedText.includes(normalizedQuery);
}

function getFilteredChapters() {
  const normalizedQuery = state.searchQuery.trim().toLowerCase();

  return CHAPTERS.filter((chapter) => {
    const subjectMatch =
      state.activeSubject === 'all' || chapter.subjectId === state.activeSubject;
    if (!subjectMatch) return false;
    return matchesSearch(chapter, normalizedQuery);
  });
}

/* ==========================================================================
   Rendering Progress Statistics
   ========================================================================== */

function updateProgressUI() {
  const totalChapters = CHAPTERS.length;
  const completedCount = state.completedIds.size;
  const overallPercent = Math.round((completedCount / totalChapters) * 100);

  if (dom.navCompletedCount) {
    dom.navCompletedCount.textContent = String(completedCount);
  }
  if (dom.overallProgressPercent) {
    dom.overallProgressPercent.textContent = `${overallPercent}%`;
  }
  if (dom.overallProgressText) {
    dom.overallProgressText.textContent = `เรียนจบแล้ว ${completedCount} จาก ${totalChapters} บทเรียน (บันทึกอัตโนมัติในเบราว์เซอร์)`;
  }
  if (dom.overallProgressTrack) {
    dom.overallProgressTrack.setAttribute('aria-valuenow', String(overallPercent));
  }
  if (dom.overallProgressFill) {
    dom.overallProgressFill.style.width = `${overallPercent}%`;
  }

  SUBJECTS.forEach((subject) => {
    const subjectChapters = CHAPTERS.filter((ch) => ch.subjectId === subject.id);
    const subjectCompleted = subjectChapters.filter((ch) => state.completedIds.has(ch.id)).length;
    const subjectTotal = subjectChapters.length;
    const subjectPercent = Math.round((subjectCompleted / subjectTotal) * 100);

    const textEl = document.getElementById(`stat-${subject.id}-text`);
    const pctEl = document.getElementById(`stat-${subject.id}-pct`);
    const barEl = document.getElementById(`stat-${subject.id}-bar`);

    if (textEl) textEl.textContent = `${subjectCompleted} / ${subjectTotal} บท`;
    if (pctEl) pctEl.textContent = `${subjectPercent}%`;
    if (barEl) barEl.style.width = `${subjectPercent}%`;
  });
}

/* ==========================================================================
   Rendering Curriculum Sections & Chapter Cards
   ========================================================================== */

function createChapterCard(chapter, subject, index) {
  const isCompleted = state.completedIds.has(chapter.id);

  const card = document.createElement('article');
  card.className = `chapter-card ${subject.themeClass}${isCompleted ? ' is-completed' : ''}`;
  card.dataset.chapterId = chapter.id;
  card.style.animationDelay = `${Math.min(index * 24, 240)}ms`;

  // Top badges row: Subject tag + Chapter number
  const topRow = document.createElement('div');
  topRow.className = 'card-top-row';

  const subjectTag = document.createElement('span');
  subjectTag.className = 'subject-tag';
  subjectTag.textContent = `${subject.shortName} • ${subject.shortGrade}`;

  const chapterBadge = document.createElement('span');
  chapterBadge.className = 'chapter-badge';
  chapterBadge.textContent = `บทที่ ${chapter.chapterNumber}`;

  topRow.appendChild(subjectTag);
  topRow.appendChild(chapterBadge);

  // Header row: Custom SVG Icon + Full Chapter Title
  const header = document.createElement('div');
  header.className = 'card-header';

  const iconWrap = document.createElement('div');
  iconWrap.className = 'chapter-icon-wrap';

  const iconImg = document.createElement('img');
  iconImg.className = 'chapter-icon';
  iconImg.src = chapter.icon;
  iconImg.alt = `ภาพประกอบ${chapter.title}`;
  iconImg.width = 56;
  iconImg.height = 56;
  iconImg.loading = 'lazy';

  iconWrap.appendChild(iconImg);

  const titleEl = document.createElement('h3');
  titleEl.className = 'chapter-title';
  titleEl.textContent = chapter.title;

  header.appendChild(iconWrap);
  header.appendChild(titleEl);

  // Brief 1-line summary
  const summaryEl = document.createElement('p');
  summaryEl.className = 'chapter-summary';
  summaryEl.textContent = chapter.summary;

  // Study status toggle button
  const statusRow = document.createElement('div');
  statusRow.className = 'card-status-row';

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'complete-toggle';
  toggleBtn.setAttribute('aria-pressed', String(isCompleted));

  const checkBox = document.createElement('span');
  checkBox.className = 'complete-check-box';
  if (isCompleted) {
    checkBox.appendChild(createCheckIcon());
  }

  const toggleText = document.createElement('span');
  toggleText.textContent = isCompleted ? 'เรียนบทนี้แล้ว' : 'ทำเครื่องหมายว่าเรียนแล้ว';

  toggleBtn.appendChild(checkBox);
  toggleBtn.appendChild(toggleText);
  toggleBtn.addEventListener('click', () => {
    toggleChapterCompleted(chapter.id);
  });

  statusRow.appendChild(toggleBtn);

  // Actions row: Primary CTA button + Copy link button
  const actionsRow = document.createElement('div');
  actionsRow.className = 'card-actions';

  const lessonLink = document.createElement('a');
  lessonLink.className = 'btn-lesson';
  lessonLink.href = chapter.url;
  if (state.openInNewTab) {
    lessonLink.target = '_blank';
    lessonLink.rel = 'noopener noreferrer';
  }
  lessonLink.setAttribute('aria-label', `เข้าสู่บทเรียน ${chapter.title}`);

  const lessonLabel = document.createElement('span');
  lessonLabel.textContent = 'เข้าสู่บทเรียน';
  lessonLink.appendChild(lessonLabel);
  lessonLink.appendChild(createExternalArrowIcon());

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'btn-copy-link';
  copyBtn.title = 'คัดลอกลิงก์บทเรียน';
  copyBtn.setAttribute('aria-label', `คัดลอกลิงก์ ${chapter.title}`);
  copyBtn.appendChild(createCopyIcon());
  copyBtn.addEventListener('click', () => {
    copyLessonUrl(chapter.url);
  });

  actionsRow.appendChild(lessonLink);
  actionsRow.appendChild(copyBtn);

  // Assemble card
  card.appendChild(topRow);
  card.appendChild(header);
  card.appendChild(summaryEl);
  card.appendChild(statusRow);
  card.appendChild(actionsRow);

  return card;
}

function renderEmptyState() {
  const emptyBox = document.createElement('div');
  emptyBox.className = 'empty-state';

  const iconWrap = document.createElement('div');
  iconWrap.className = 'empty-state-icon';
  const searchIcon = createSvgElement('svg', {
    viewBox: '0 0 24 24',
    width: '28',
    height: '28',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  });
  searchIcon.appendChild(createSvgElement('circle', { cx: '11', cy: '11', r: '8' }));
  searchIcon.appendChild(createSvgElement('path', { d: 'm21 21-4.3-4.3' }));
  iconWrap.appendChild(searchIcon);

  const heading = document.createElement('h2');
  heading.className = 'empty-state-title';
  heading.textContent = 'ไม่พบบทเรียนที่ตรงกับคำค้นหา';

  const desc = document.createElement('p');
  desc.className = 'empty-state-desc';
  desc.textContent = `ไม่พบผลลัพธ์สำหรับ "${state.searchQuery.trim()}" ในหมวดหมู่ที่เลือก ลองเปลี่ยนคำค้นหาหรือแสดงบทเรียนทั้งหมด`;

  const clearAction = document.createElement('button');
  clearAction.type = 'button';
  clearAction.className = 'btn-clear-search-action';
  clearAction.textContent = 'แสดงบทเรียนทั้งหมด';
  clearAction.addEventListener('click', () => {
    setSearchQuery('');
    setActiveSubject('all');
  });

  emptyBox.appendChild(iconWrap);
  emptyBox.appendChild(heading);
  emptyBox.appendChild(desc);
  emptyBox.appendChild(clearAction);

  return emptyBox;
}

function renderCurriculum() {
  const filteredChapters = getFilteredChapters();
  dom.curriculumContainer.innerHTML = '';

  if (dom.resultsCount) {
    dom.resultsCount.textContent = `แสดง ${filteredChapters.length} จาก ${CHAPTERS.length} บทเรียน`;
  }

  if (filteredChapters.length === 0) {
    dom.curriculumContainer.appendChild(renderEmptyState());
    return;
  }

  const fragment = document.createDocumentFragment();

  SUBJECTS.forEach((subject) => {
    const subjectChapters = filteredChapters.filter((ch) => ch.subjectId === subject.id);
    if (subjectChapters.length === 0) return;

    const section = document.createElement('section');
    section.id = `section-${subject.id}`;
    section.className = `subject-section ${subject.themeClass}`;
    section.setAttribute('aria-labelledby', `heading-${subject.id}`);

    // Section Header
    const header = document.createElement('div');
    header.className = 'subject-header';

    const headerMain = document.createElement('div');
    headerMain.className = 'subject-header-main';

    const subjectIcon = document.createElement('img');
    subjectIcon.className = 'subject-header-icon';
    subjectIcon.src = subject.icon;
    subjectIcon.alt = '';
    subjectIcon.width = 48;
    subjectIcon.height = 48;

    const headerText = document.createElement('div');

    const kicker = document.createElement('span');
    kicker.className = 'subject-header-kicker';
    kicker.textContent = `${subject.categoryLabel} • ${subject.grade}`;

    const title = document.createElement('h2');
    title.id = `heading-${subject.id}`;
    title.className = 'subject-header-title';
    title.textContent = subject.name;

    const desc = document.createElement('p');
    desc.className = 'subject-header-desc';
    desc.textContent = subject.description;

    headerText.appendChild(kicker);
    headerText.appendChild(title);
    headerText.appendChild(desc);

    headerMain.appendChild(subjectIcon);
    headerMain.appendChild(headerText);

    const countBadge = document.createElement('span');
    countBadge.className = 'subject-header-count';
    countBadge.textContent = `${subjectChapters.length} บทเรียน`;

    header.appendChild(headerMain);
    header.appendChild(countBadge);

    // Chapters Grid
    const grid = document.createElement('div');
    grid.className = 'chapters-grid';

    subjectChapters.forEach((chapter, index) => {
      grid.appendChild(createChapterCard(chapter, subject, index));
    });

    section.appendChild(header);
    section.appendChild(grid);
    fragment.appendChild(section);
  });

  dom.curriculumContainer.appendChild(fragment);
}

/* ==========================================================================
   Interactive State Mutators
   ========================================================================== */

function toggleChapterCompleted(chapterId) {
  if (state.completedIds.has(chapterId)) {
    state.completedIds.delete(chapterId);
  } else {
    state.completedIds.add(chapterId);
  }
  saveCompletedToStorage();
  updateProgressUI();

  // Update the targeted card in-place to avoid re-animating the entire grid
  const card = dom.curriculumContainer.querySelector(`[data-chapter-id="${chapterId}"]`);
  if (card) {
    const isCompleted = state.completedIds.has(chapterId);
    card.classList.toggle('is-completed', isCompleted);

    const toggleBtn = card.querySelector('.complete-toggle');
    const checkBox = card.querySelector('.complete-check-box');
    const labelSpan = toggleBtn ? toggleBtn.querySelector('span:last-child') : null;

    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isCompleted));
    }
    if (checkBox) {
      checkBox.innerHTML = '';
      if (isCompleted) {
        checkBox.appendChild(createCheckIcon());
      }
    }
    if (labelSpan) {
      labelSpan.textContent = isCompleted ? 'เรียนบทนี้แล้ว' : 'ทำเครื่องหมายว่าเรียนแล้ว';
    }
  }
}

function syncMobileSubjectSelect(subjectId) {
  if (dom.mobileSubjectSelect && dom.mobileSubjectSelect.value !== subjectId) {
    dom.mobileSubjectSelect.value = subjectId;
  }
  if (dom.mobileSelectDot) {
    dom.mobileSelectDot.dataset.subject = subjectId;
  }
}

function setActiveSubject(subjectId) {
  state.activeSubject = subjectId;

  let activeTab = null;
  dom.filterTabs.forEach((tab) => {
    const isMatch = tab.dataset.subject === subjectId;
    tab.classList.toggle('is-active', isMatch);
    tab.setAttribute('aria-selected', String(isMatch));
    if (isMatch) {
      activeTab = tab;
    }
  });

  syncMobileSubjectSelect(subjectId);

  if (
    activeTab &&
    window.innerWidth >= 768 &&
    typeof activeTab.scrollIntoView === 'function'
  ) {
    activeTab.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }

  renderCurriculum();
}

function setProgressDetailsExpanded(expanded) {
  if (!dom.progressDashboard || !dom.progressDetailsToggle) return;
  dom.progressDashboard.classList.toggle('is-expanded', expanded);
  dom.progressDetailsToggle.setAttribute('aria-expanded', String(expanded));
  const labelEl = dom.progressDetailsToggle.querySelector('.progress-toggle-label');
  if (labelEl) {
    labelEl.textContent = expanded ? 'ซ่อนรายละเอียด' : 'รายละเอียดรายวิชา';
  }
}

function setSearchQuery(query) {
  state.searchQuery = query;
  if (dom.searchInput && dom.searchInput.value !== query) {
    dom.searchInput.value = query;
  }
  if (dom.searchClear) {
    dom.searchClear.hidden = query.length === 0;
  }
  renderCurriculum();
}

function updateAllLessonLinksTarget() {
  const links = dom.curriculumContainer.querySelectorAll('.btn-lesson');
  links.forEach((link) => {
    if (state.openInNewTab) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.removeAttribute('target');
      link.removeAttribute('rel');
    }
  });
}

function jumpToSubjectSection(subjectId) {
  if (state.searchQuery.trim() !== '') {
    setSearchQuery('');
  }
  if (state.activeSubject !== 'all' && state.activeSubject !== subjectId) {
    setActiveSubject('all');
  }

  const targetSection = document.getElementById(`section-${subjectId}`);
  if (targetSection) {
    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ==========================================================================
   Reset Progress Modal
   ========================================================================== */

function openResetModal() {
  if (!dom.resetModal) return;
  dom.resetModal.hidden = false;
  if (dom.resetCancelBtn) {
    dom.resetCancelBtn.focus();
  }
}

function closeResetModal() {
  if (!dom.resetModal) return;
  dom.resetModal.hidden = true;
  if (dom.resetProgressBtn) {
    dom.resetProgressBtn.focus();
  }
}

function confirmResetProgress() {
  state.completedIds.clear();
  saveCompletedToStorage();
  updateProgressUI();
  renderCurriculum();
  closeResetModal();
  showToast('รีเซ็ตความคืบหน้าเรียบร้อยแล้ว');
}

/* ==========================================================================
   Hero Interactive Particle & Orbit Canvas
   ========================================================================== */

function initHeroCanvas() {
  const canvas = dom.heroCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationFrameId = null;

  const pointer = { x: 0, y: 0, active: false };
  const palette = [
    'rgba(79, 70, 229, 0.42)',   // Indigo (Physics)
    'rgba(124, 58, 237, 0.38)',  // Violet (Astronomy)
    'rgba(5, 150, 105, 0.36)',   // Emerald (Physical Science)
    'rgba(13, 148, 136, 0.34)',  // Teal
  ];

  const particles = [];

  function buildParticles() {
    particles.length = 0;
    const targetCount = width < 640
      ? 12
      : Math.max(18, Math.min(42, Math.floor(width / 38)));

    for (let i = 0; i < targetCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.34,
        radius: 1.8 + Math.random() * 2.4,
        color: palette[i % palette.length],
      });
    }
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildParticles();
    if (prefersReducedMotion) {
      drawFrame(0);
    }
  }

  function drawOrbits(time) {
    const centerX = width * 0.84;
    const centerY = height * 0.32;
    const baseRadius = Math.min(width, height) * 0.28;

    ctx.save();
    ctx.translate(centerX, centerY);

    [0.65, 1.0, 1.38].forEach((scale, idx) => {
      const rx = baseRadius * scale;
      const ry = rx * 0.46;
      const tilt = -0.28 + idx * 0.34;

      ctx.save();
      ctx.rotate(tilt);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle =
        idx === 0
          ? 'rgba(79, 70, 229, 0.10)'
          : idx === 1
            ? 'rgba(124, 58, 237, 0.10)'
            : 'rgba(5, 150, 105, 0.09)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Orbiting satellite dot
      const angle = time * (0.00035 + idx * 0.00014) + idx * 2.1;
      const dotX = Math.cos(angle) * rx;
      const dotY = Math.sin(angle) * ry;

      ctx.beginPath();
      ctx.arc(dotX, dotY, 3, 0, Math.PI * 2);
      ctx.fillStyle = palette[idx];
      ctx.fill();
      ctx.restore();
    });

    ctx.restore();
  }

  function drawFrame(time) {
    ctx.clearRect(0, 0, width, height);
    drawOrbits(time);

    const maxDistance = 135;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 110) {
            p.x += (dx / dist) * 0.35;
            p.y += (dy / dist) * 0.35;
          }
        }
      }

      // Connect nearby nodes
      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.18;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(drawFrame);
    }
  }

  const heroSection = canvas.parentElement;
  heroSection.addEventListener('mousemove', (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  });

  heroSection.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  if (!prefersReducedMotion) {
    animationFrameId = window.requestAnimationFrame(drawFrame);
  }

  // Pause animation when browser tab is hidden to conserve battery
  document.addEventListener('visibilitychange', () => {
    if (prefersReducedMotion) return;
    if (document.hidden && animationFrameId !== null) {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    } else if (!document.hidden && animationFrameId === null) {
      animationFrameId = window.requestAnimationFrame(drawFrame);
    }
  });
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */

function bindEvents() {
  // Filter tabs (desktop/tablet)
  dom.filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setActiveSubject(tab.dataset.subject || 'all');
    });
  });

  // Mobile subject dropdown
  if (dom.mobileSubjectSelect) {
    dom.mobileSubjectSelect.addEventListener('change', (event) => {
      setActiveSubject(event.target.value || 'all');
    });
  }

  // Mobile progress details accordion toggle
  if (dom.progressDetailsToggle && dom.progressDashboard) {
    dom.progressDetailsToggle.addEventListener('click', () => {
      const nextExpanded = !dom.progressDashboard.classList.contains('is-expanded');
      setProgressDetailsExpanded(nextExpanded);
    });
  }

  // Mini subject progress cards act as quick subject filters
  document.querySelectorAll('[data-filter-shortcut]').forEach((cardBtn) => {
    cardBtn.addEventListener('click', () => {
      const targetSubject = cardBtn.dataset.filterShortcut;
      if (targetSubject) {
        setActiveSubject(targetSubject);
        if (window.innerWidth < 768) {
          setProgressDetailsExpanded(false);
        }
        const controlsBar = document.querySelector('.controls-bar');
        if (controlsBar) {
          controlsBar.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Floating Back-to-Top button visibility and action
  if (dom.fabBackTop) {
    let scrollTicking = false;
    const updateFabVisibility = () => {
      dom.fabBackTop.hidden = window.scrollY < 360;
      scrollTicking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!scrollTicking) {
          window.requestAnimationFrame(updateFabVisibility);
          scrollTicking = true;
        }
      },
      { passive: true }
    );

    dom.fabBackTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    updateFabVisibility();
  }

  // Navbar & footer quick jump links
  document.querySelectorAll('[data-jump-subject]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      const subjectId = anchor.dataset.jumpSubject;
      if (subjectId) {
        jumpToSubjectSection(subjectId);
      }
    });
  });

  // Real-time search input
  if (dom.searchInput) {
    dom.searchInput.addEventListener('input', (event) => {
      setSearchQuery(event.target.value);
    });
  }

  // Clear search button
  if (dom.searchClear) {
    dom.searchClear.addEventListener('click', () => {
      setSearchQuery('');
      if (dom.searchInput) {
        dom.searchInput.focus();
      }
    });
  }

  // Open in new tab preference toggle
  if (dom.newTabToggle) {
    dom.newTabToggle.checked = state.openInNewTab;
    dom.newTabToggle.addEventListener('change', (event) => {
      state.openInNewTab = event.target.checked;
      saveNewTabPrefToStorage();
      updateAllLessonLinksTarget();
      showToast(
        state.openInNewTab
          ? 'ตั้งค่าให้เปิดบทเรียนในแท็บใหม่แล้ว'
          : 'ตั้งค่าให้เปิดบทเรียนในหน้าต่างเดิมแล้ว'
      );
    });
  }

  // Reset progress modal controls
  if (dom.resetProgressBtn) {
    dom.resetProgressBtn.addEventListener('click', openResetModal);
  }
  if (dom.resetCancelBtn) {
    dom.resetCancelBtn.addEventListener('click', closeResetModal);
  }
  if (dom.resetConfirmBtn) {
    dom.resetConfirmBtn.addEventListener('click', confirmResetProgress);
  }
  if (dom.resetModal) {
    dom.resetModal.addEventListener('click', (event) => {
      if (event.target === dom.resetModal) {
        closeResetModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dom.resetModal && !dom.resetModal.hidden) {
      closeResetModal();
    }
  });
}

function init() {
  loadStateFromStorage();
  syncMobileSubjectSelect(state.activeSubject);
  bindEvents();
  updateProgressUI();
  renderCurriculum();
  initHeroCanvas();
}

document.addEventListener('DOMContentLoaded', init);
