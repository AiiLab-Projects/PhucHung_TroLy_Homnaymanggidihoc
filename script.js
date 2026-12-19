const weatherSelect = document.getElementById('weather');
const tempInput = document.getElementById('temperature');
const scheduleSelect = document.getElementById('schedule');
const activitySelect = document.getElementById('activity');
const hasLaptop = document.getElementById('hasLaptop');
const hasWater = document.getElementById('hasWater');
const needLunch = document.getElementById('needLunch');
const recommendationsList = document.getElementById('recommendations');
const tipText = document.getElementById('tipText');
const moodBadge = document.getElementById('moodBadge');
const suggestBtn = document.getElementById('suggestBtn');
const randomBtn = document.getElementById('randomBtn');

const weatherProfiles = {
  sunny: { label: 'nắng đẹp', items: ['Áo khoác mỏng', 'Kính mát', 'Nước uống', 'Sổ tay / vở'] },
  rainy: { label: 'mưa', items: ['Áo mưa hoặc ô', 'Giày chống ướt', 'Mũ hoặc áo khoác nhẹ', 'Túi chống nước'] },
  cloudy: { label: 'ám mây', items: ['Áo khoác nhẹ', 'Bút bi dự phòng', 'Laptop nếu cần học', 'Nước uống'] },
  cool: { label: 'lạnh / mát', items: ['Áo khoác gió', 'Khăn tay', 'Áo len mỏng', 'Giày bền'] },
  hot: { label: 'nóng bức', items: ['Áo thoáng', 'Nước giữ ấm / bình nước', 'Mũ hoặc khăn', 'Chai nước cá nhân'] },
};

const scheduleProfiles = {
  study: ['Sách giáo khoa', 'Vở ghi', 'Bút chì / bút bi', 'Laptop'],
  lab: ['Mũ bảo hiểm nếu cần', 'Áo khoác bảo hộ', 'Máy tính hoặc USB', 'Bút và giấy'],
  sport: ['Áo thể thao', 'Giày thể thao', 'Nước', 'Dụng cụ thể thao cá nhân'],
  project: ['Laptop', 'Chuột nếu cần', 'USB / ổ cứng', 'Sổ ghi ý tưởng'],
  exam: ['Máy tính nếu được phép', 'Bút viết dự phòng', 'Thẻ học sinh', 'Nước uống'],
};

const subjectProfiles = {
  math: { label: 'Toán', icon: '📐', items: ['Sách giáo khoa Toán', 'Vở Toán', 'Thước kẻ, compa, êke', 'Máy tính cầm tay'] },
  literature: { label: 'Ngữ văn', icon: '📖', items: ['Sách giáo khoa Ngữ văn', 'Vở soạn văn', 'Bút mực / bút bi'] },
  english: { label: 'Tiếng Anh', icon: '🔤', items: ['Sách giáo khoa Tiếng Anh', 'Vở từ vựng', 'Sổ tay ngữ pháp'] },
  physics: { label: 'Vật lý', icon: '⚡', items: ['Sách giáo khoa Vật lý', 'Vở Vật lý', 'Máy tính cầm tay', 'Thước kẻ'] },
  chemistry: { label: 'Hóa học', icon: '🧪', items: ['Sách giáo khoa Hóa học', 'Bảng tuần hoàn', 'Máy tính cầm tay'] },
  biology: { label: 'Sinh học', icon: '🧬', items: ['Sách giáo khoa Sinh học', 'Vở Sinh học', 'Bút màu / bút chì'] },
  history: { label: 'Lịch sử', icon: '🏛️', items: ['Sách giáo khoa Lịch sử', 'Vở Lịch sử', 'Tập bản đồ / lược đồ'] },
  geography: { label: 'Địa lý', icon: '🌏', items: ['Sách giáo khoa Địa lý', 'Tập bản đồ Địa lý', 'Bút chì màu'] },
  it: { label: 'Tin học', icon: '💻', items: ['Sách giáo khoa Tin học', 'USB', 'Laptop nếu cần'] },
  civic: { label: 'GDCD', icon: '⚖️', items: ['Sách giáo khoa GDCD', 'Vở GDCD'] },
  pe: { label: 'Thể dục', icon: '🏃', items: ['Quần áo thể dục', 'Giày thể thao', 'Chai nước', 'Khăn lau mồ hôi'] },
  art: { label: 'Mỹ thuật', icon: '🎨', items: ['Vở / giấy vẽ', 'Bút chì, tẩy', 'Màu vẽ / bút màu', 'Thước kẻ'] },
  music: { label: 'Âm nhạc', icon: '🎵', items: ['Sách giáo khoa Âm nhạc', 'Vở nhạc', 'Nhạc cụ (sáo, recorder) nếu cần'] },
};

const subjectChips = document.getElementById('subjectChips');
const subjectList = document.getElementById('subjectList');

subjectChips.innerHTML = Object.entries(subjectProfiles)
  .map(
    ([key, subject]) => `
      <label class="check-wrap">
        <input type="checkbox" class="subject-check" value="${key}" />
        <span>${subject.icon} ${subject.label}</span>
      </label>`
  )
  .join('');

const subjectChecks = [...subjectChips.querySelectorAll('.subject-check')];

function renderSubjects() {
  const selected = subjectChecks.filter((box) => box.checked).map((box) => subjectProfiles[box.value]);

  if (selected.length === 0) {
    subjectList.innerHTML = '<li class="subject-empty">Chưa chọn môn nào. Hãy chọn môn học hôm nay ở bên trái.</li>';
    return;
  }

  subjectList.innerHTML = selected
    .map(
      (subject) => `
        <li>
          <strong>${subject.icon} ${subject.label}</strong>
          <span>${subject.items.join(' • ')}</span>
        </li>`
    )
    .join('');
}

function randomFrom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function buildRecommendations() {
  const temperature = Number(tempInput.value) || 25;
  const weather = weatherSelect.value;
  const schedule = scheduleSelect.value;
  const activity = activitySelect.value;

  const items = new Set();

  const weatherItems = weatherProfiles[weather].items;
  weatherItems.forEach((item) => items.add(item));

  const scheduleItems = scheduleProfiles[schedule];
  scheduleItems.forEach((item) => items.add(item));

  if (temperature >= 30) {
    items.add('Nước uống lớn hơn bình thường');
    items.add('Bình nước hoặc ly uống');
  }

  if (temperature <= 20) {
    items.add('Áo khoác ấm');
    items.add('Khăn quàng');
  }

  if (activity === 'travel') {
    items.add('Dây sạc dự phòng');
    items.add('Tiền mặt / thẻ học sinh');
  }

  if (activity === 'outdoor') {
    items.add('Kem chống nắng');
    items.add('Áo chống nắng');
  }

  if (activity === 'longday') {
    items.add('Bữa ăn nhẹ');
    items.add('Mì ăn liền / đồ ăn nhẹ dự phòng');
  }

  if (hasLaptop.checked) {
    items.add('Laptop / sạc laptop');
  }

  if (hasWater.checked) {
    items.add('Bình nước cá nhân');
  }

  if (needLunch.checked) {
    items.add('Hộp cơm / đồ ăn nhẹ');
  }

  const essentials = [
    'Điện thoại',
    'Ví / thẻ học sinh',
    'Bút viết',
    'Vở / sách',
  ];

  essentials.forEach((item) => items.add(item));

  const finalList = [...items];
  const prioritized = finalList.slice(0, 7);

  if (prioritized.length < 6) {
    prioritized.push(randomFrom(['Dây sạc', 'Khăn tay', 'Mũ', 'Bút dự phòng']));
  }

  recommendationsList.innerHTML = prioritized
    .map((item) => `<li>${item}</li>`)
    .join('');

  const vibe = temperature >= 30 ? '🌞 Nóng' : temperature <= 20 ? '🧥 Lạnh' : '✅ Dễ chịu';
  moodBadge.textContent = vibe;

  const tips = {
    sunny: 'Nắng gắt nên mang thêm nước và áo khoác mỏng để tránh nóng ngột.',
    rainy: 'Mưa là thời gian cần ưu tiên áo mưa và giày chống ướt để không ướt cả ngày.',
    cloudy: 'Thời tiết âm u nên đối phó với gió và mang cả đồ học lẫn đồ dự phòng.',
    cool: 'Nhiệt độ mát nên mang áo khoác nhẹ nhưng vẫn giữ thoải mái khi di chuyển.',
    hot: 'Ngày nóng, thứ quan trọng nhất là bình nước và quần áo thoáng mát.',
  };

  tipText.textContent = tips[weather];

  renderSubjects();
}

function randomizePreset() {
  const weatherValues = Object.keys(weatherProfiles);
  const scheduleValues = Object.keys(scheduleProfiles);
  const activityValues = Object.keys({ normal: true, travel: true, outdoor: true, longday: true });

  weatherSelect.value = randomFrom(weatherValues);
  tempInput.value = String(Math.floor(Math.random() * 22) + 18);
  scheduleSelect.value = randomFrom(scheduleValues);
  activitySelect.value = randomFrom(activityValues);
  hasLaptop.checked = Math.random() > 0.2;
  hasWater.checked = true;
  needLunch.checked = Math.random() > 0.5;

  subjectChecks.forEach((box) => {
    box.checked = false;
  });
  [...subjectChecks]
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.floor(Math.random() * 3) + 3)
    .forEach((box) => {
      box.checked = true;
    });

  buildRecommendations();
}

subjectChecks.forEach((box) => box.addEventListener('change', renderSubjects));
suggestBtn.addEventListener('click', buildRecommendations);
randomBtn.addEventListener('click', randomizePreset);

buildRecommendations();
