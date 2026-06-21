// 옥야고등학교 생활기록부 관리 프로그램 Renderer Logic (Electron & Web Browser 하이브리드 지원)

// 1. 키워드 및 문장 템플릿 데이터베이스 (생활기록부용 종결어미 ~함, ~임 반영)
const KEYWORD_TEMPLATES = {
  sincerity: {
    name: "성실함",
    academic: "수업 시간마다 가장 앞자리에 앉아 교사의 설명에 집중하며, 배운 내용을 철저히 복습하고 스스로 심화 학습을 계획하여 실천하는 성실한 학업 태도를 보임.",
    relationship: "학급의 공동 과제나 청소 시간 등 보이지 않는 곳에서도 묵묵히 자신의 역할을 수행하며, 학급 급우들이 기피하는 궂은일에도 솔선수범하는 성실함을 나타냄.",
    conduct: "학급 규칙을 철저히 준수하고 교내 행사에 빠짐없이 참여하며, 규칙적인 생활 습관과 성실한 태도로 타의 모범이 됨."
  },
  passionate: {
    name: "열정적",
    academic: "교과 과정에 머무르지 않고 깊이 있는 탐구를 위해 관련 전문 서적을 찾아 읽으며 의문을 해결하려는 학구열이 매우 남다름.",
    relationship: "학급 행사 및 모둠 활동 시 적극적으로 토론에 참여하고, 급우들을 독려하며 최선의 결론을 이끌어내기 위해 열정적으로 몰입함.",
    conduct: "자신의 진로 분야에 대한 명확한 목표 의식을 바탕으로 관련 동아리 탐구 프로젝트와 실험에 주도적으로 참여하며 지속적인 성장을 보임."
  },
  leadership: {
    name: "리더십 있음",
    academic: "학급 반장(부반장)으로서 급우들의 의견을 경청하고 조율하며, 민주적이고 화합하는 학급 분위기를 조성하는 데 뛰어난 지도력을 발휘함.",
    relationship: "모둠 활동 수행 시 뛰어난 조직력과 역할 분담 능력으로 모둠원들의 적극적인 참여를 이끌어내고, 갈등이 발생했을 때 합리적인 중재자 역할을 훌륭히 수행함.",
    conduct: "타인에 대한 깊은 공감 능력을 바탕으로 소외되는 친구 없이 모두가 학급 활동에 참여할 수 있도록 돕는 포용력 있는 리더십을 보임."
  },
  creative: {
    name: "창의적임",
    academic: "주어진 문제나 탐구 과제에 대해 기존의 방식에 얽매이지 않고 다각도로 분석하며, 참신하고 효율적인 대안을 제시하는 능력이 탁월함.",
    relationship: "수업 중 창의적인 질문과 아이디어를 자주 제시하여 수업 분위기를 활성화하며, 어려운 개념을 자신만의 독창적인 비유와 논리로 재해석하여 완성도 높은 결과물을 만들어냄.",
    conduct: "기획력과 예술적 감수성이 뛰어나 학급 게시판 기획이나 교내 행사 연출 시 독창적이고 세련된 아이디어로 주변의 호평을 받음."
  },
  responsibility: {
    name: "책임감",
    academic: "학급 내 1인 1역할을 맡아 1년 동안 한결같이 책임감 있게 수행하여 학급의 안정적인 운영에 묵묵히 기여함.",
    relationship: "자신에게 주어진 역할은 어떠한 어려움이 있어도 끝까지 수행하려는 강한 책임감을 가졌으며, 모둠 활동 시에도 끝까지 솔선수범하여 완성도 높은 마무리를 책임짐.",
    conduct: "자신의 선택과 행동에 책임을 질 줄 아는 성숙한 청소년으로, 학업적 부족함을 스스로 인정하고 이를 보완하기 위해 끈기 있게 노력하는 모습을 보여줌."
  },
  talented: {
    name: "재능있음",
    academic: "수리적 감각과 논리적 사고력이 매우 뛰어나며, 복잡한 공식이나 알고리즘의 원리를 분석하고 응용하는 탐구력과 수학적 재능이 우수함.",
    relationship: "어휘력과 글쓰기 표현력이 탁월하여 자신의 생각을 조리 있고 설득력 있게 전달하는 문장 구성력이 우수하며, 토론과 발표 분야에서 뛰어난 성과를 냄.",
    conduct: "예술적 감수성과 체력이 뛰어나 체육 활동 및 예술 관련 동아리 등 다방면에서 두각을 나타내며, 학급의 다양한 활력을 불어넣는 역할을 톡톡히 함."
  },
  trustworthy: {
    name: "신뢰가능함",
    academic: "정직하고 바른 품성을 지니고 있으며 언행이 일치하여, 급우들은 물론 교사에게도 두터운 신뢰를 얻는 학급의 든든한 중심 역할을 함.",
    relationship: "공동의 약속과 가치를 존중하며 타인을 배려하고 경청하는 자세를 가져, 주변 친구들이 고민이 있을 때 가장 먼저 찾아와 상담하는 성품을 보여줌.",
    conduct: "선생님이 부여한 임무나 학급 자치 활동을 빈틈없이 성실히 완수하며, 꼼꼼하고 믿음직스럽게 처리하는 신뢰감을 줌."
  },
  character: {
    name: "인성이 훌륭함",
    academic: "항상 타인을 먼저 배려하고 양보하는 따뜻한 성품을 지녔으며, 학업이나 일상생활에서 어려움을 겪는 급우에게 늘 친절하게 다가가 스스럼없이 도움을 제공함.",
    relationship: "웃어른께 예의를 갖추고 공손하며 인사를 밝게 건네는 등 생활 태도가 매우 바르고 성숙하여 주변 사람들에게 긍정적인 영향을 줌.",
    conduct: "친구들의 의견을 편견 없이 경청하고 타인의 아픔에 진심으로 공감할 줄 아는 성숙하고 따뜻한 인성을 소유하고 있습니다."
  }
};

// 2. 프로그램 전역 상태
let state = {
  students: [],          // 학생 목록 { id, name, phone, grade, notes }
  currentFilePath: null, // 로드된 CSV 파일 경로/이름
  selectedStudentId: null, // 정보 수정 및 추천서 작성 대상 학생 ID
  selectedKeyword: null  // 작성기 탭에서 선택된 키워드
};

// 3. DOM 요소 선택 (깃허브 웹 및 로딩 지연 null 대비 getter 처리)
const els = {
  // 공통
  get tabButtons() { return document.querySelectorAll('.tab-btn'); },
  get panels() { return document.querySelectorAll('.content-panel'); },
  get currentFilePath() { return document.getElementById('current-file-path'); },
  get toast() { return document.getElementById('toast'); },
  
  // 탭 1: 학생 목록
  get btnOpenCsv() { return document.getElementById('btn-open-csv'); },
  get btnSaveAsCsv() { return document.getElementById('btn-save-as-csv'); },
  get btnSaveCsv() { return document.getElementById('btn-save-csv'); },
  get searchInput() { return document.getElementById('search-input'); },
  get sortSelect() { return document.getElementById('sort-select'); },
  get studentTableBody() { return document.getElementById('student-table-body'); },
  
  // 탭 2: 학생 등록/수정
  get quickStudentList() { return document.getElementById('quick-student-list'); },
  get formTitle() { return document.getElementById('form-title'); },
  get editModeBadge() { return document.getElementById('edit-mode-badge'); },
  get studentForm() { return document.getElementById('student-form'); },
  get inputStudentId() { return document.getElementById('input-student-id'); },
  get inputName() { return document.getElementById('input-name'); },
  get inputPhone() { return document.getElementById('input-phone'); },
  get inputGrade() { return document.getElementById('input-grade'); },
  get inputNotes() { return document.getElementById('input-notes'); },
  get btnDeleteStudent() { return document.getElementById('btn-delete-student'); },
  get btnClearForm() { return document.getElementById('btn-clear-form'); },
  get btnSubmitForm() { return document.getElementById('btn-submit-form'); },
  
  // 탭 3: 생활기록부 작성기
  get builderStudentSelect() { return document.getElementById('builder-student-select'); },
  get builderStudentInfoCard() { return document.getElementById('builder-student-info-card'); },
  get builderInfoGrade() { return document.getElementById('builder-info-grade'); },
  get builderInfoNotes() { return document.getElementById('builder-info-notes'); },
  get keywordButtons() { return document.querySelectorAll('.keyword-btn'); },
  get templateHelperText() { return document.getElementById('template-helper-text'); },
  get templatesListContainer() { return document.getElementById('templates-list-container'); },
  get tempAcademic() { return document.getElementById('temp-academic'); },
  get tempTextAcademic() { return document.getElementById('temp-text-academic'); },
  get tempRelationship() { return document.getElementById('temp-relationship'); },
  get tempTextRelationship() { return document.getElementById('temp-text-relationship'); },
  get tempConduct() { return document.getElementById('temp-conduct'); },
  get tempTextConduct() { return document.getElementById('temp-text-conduct'); },
  get draftTextarea() { return document.getElementById('draft-textarea'); },
  get charCountVal() { return document.getElementById('char-count-val'); },
  get btnClearDraft() { return document.getElementById('btn-clear-draft'); },
  get btnCopyDraft() { return document.getElementById('btn-copy-draft'); }
};

// 4. 초기화 실행
document.addEventListener('DOMContentLoaded', () => {
  setupTabEvents();
  setupCsvEvents();
  setupFilterEvents();
  setupFormEvents();
  setupBuilderEvents();
  updateTable();
  
  // 웹 브라우저 단독 구동 환경 감지 및 UI 조정
  if (!window.electronAPI) {
    els.btnSaveCsv.style.display = 'none'; // 브라우저는 로컬 파일 직접 덮어쓰기가 안 되므로 감춤
    els.currentFilePath.parentElement.style.backgroundColor = '#ecfdf5';
    els.currentFilePath.parentElement.style.borderColor = '#a7f3d0';
    document.querySelector('.status-label').textContent = '접속 모드:';
    els.currentFilePath.textContent = '웹 브라우저 (로컬 구동)';
  }
});

// 5. 탭 전환 이벤트 설정
function setupTabEvents() {
  els.tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTabId = btn.getAttribute('data-tab');
      
      // 버튼 클래스 변경
      els.tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // 패널 활성화
      els.panels.forEach(panel => {
        if (panel.id === targetTabId) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
      
      // 탭 전환 시 화면 갱신 작업
      if (targetTabId === 'tab-edit') {
        updateQuickSidebar();
      } else if (targetTabId === 'tab-builder') {
        updateBuilderStudentSelect();
      }
    });
  });
}

// 6. CSV 파일 제어 이벤트 (일렉트론 IPC 및 웹 브라우저 표준 연동)
function setupCsvEvents() {
  // CSV 파일 열기
  els.btnOpenCsv.addEventListener('click', async () => {
    if (window.electronAPI) {
      // 1) Electron 데스크톱 앱 모드
      try {
        const fileData = await window.electronAPI.openFileDialog();
        if (!fileData) return;
        
        const { filePath, content } = fileData;
        state.currentFilePath = filePath;
        els.currentFilePath.textContent = filePath;
        els.currentFilePath.title = filePath;
        els.btnSaveCsv.disabled = false;
        
        loadCsvData(content);
        showToast("CSV 파일을 성공적으로 불러왔습니다.");
      } catch (err) {
        console.error(err);
        alert("CSV 파일을 읽는 중 오류가 발생했습니다.\n" + err.message);
      }
    } else {
      // 2) 일반 웹 브라우저 모드
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.csv';
      
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        state.currentFilePath = file.name;
        els.currentFilePath.textContent = `가져온 파일: ${file.name}`;
        
        const reader = new FileReader();
        reader.onload = (evt) => {
          let content = evt.target.result;
          if (content.startsWith('\ufeff')) {
            content = content.substring(1);
          }
          loadCsvData(content);
          showToast(`'${file.name}' 데이터를 불러왔습니다.`);
        };
        reader.readAsText(file, 'utf-8');
      });
      
      fileInput.click();
    }
  });

  // 다른 이름으로 CSV 저장 (또는 브라우저 다운로드)
  els.btnSaveAsCsv.addEventListener('click', async () => {
    const headers = ['학번', '이름', '연락처', '학업성적', '특이사항'];
    const csvRows = state.students.map(s => [s.id, s.name, s.phone, s.grade, s.notes]);
    const csvString = stringifyCSV(headers, csvRows);

    if (window.electronAPI) {
      // 1) Electron 데스크톱 앱 모드
      try {
        const filePath = await window.electronAPI.saveFileDialog('students.csv');
        if (!filePath) return;
        
        state.currentFilePath = filePath;
        els.currentFilePath.textContent = filePath;
        els.currentFilePath.title = filePath;
        els.btnSaveCsv.disabled = false;
        
        await saveCsvToFile();
        showToast("CSV 파일이 다른 이름으로 저장되었습니다.");
      } catch (err) {
        console.error(err);
        alert("파일 저장 중 오류가 발생했습니다.\n" + err.message);
      }
    } else {
      // 2) 일반 웹 브라우저 모드 (파일 다운로드 작동)
      // Excel 한글 안깨지도록 UTF-8 BOM (\ufeff) 탑재
      const blob = new Blob(['\ufeff' + csvString], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', state.currentFilePath || 'students_okya.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      showToast("학생 정보 CSV 다운로드가 완료되었습니다.");
    }
  });

  // 현재 파일에 저장 (Electron 전용)
  els.btnSaveCsv.addEventListener('click', async () => {
    if (!state.currentFilePath) return;
    try {
      await saveCsvToFile();
      showToast("학생 정보가 현재 CSV 파일에 저장되었습니다.");
    } catch (err) {
      console.error(err);
      alert("파일 저장 중 오류가 발생했습니다.\n" + err.message);
    }
  });
}

// 7. 검색 및 정렬 필터
function setupFilterEvents() {
  els.searchInput.addEventListener('input', updateTable);
  els.sortSelect.addEventListener('change', updateTable);
}

// 8. 학생 정보 등록/수정 폼 관련 이벤트
function setupFormEvents() {
  els.btnClearForm.addEventListener('click', () => {
    clearEditForm();
  });

  els.studentForm.addEventListener('submit', () => {
    const id = els.inputStudentId.value.trim();
    const name = els.inputName.value.trim();
    const phone = els.inputPhone.value.trim();
    const grade = els.inputGrade.value.trim();
    const notes = els.inputNotes.value.trim();

    if (!id || !name) {
      alert("학번과 이름은 필수 입력 항목입니다.");
      return;
    }

    if (state.selectedStudentId) {
      // 수정 모드
      const index = state.students.findIndex(s => s.id === state.selectedStudentId);
      
      if (id !== state.selectedStudentId) {
        const isDuplicate = state.students.some(s => s.id === id);
        if (isDuplicate) {
          alert("이미 존재하는 학번입니다. 다른 학번을 입력해주세요.");
          return;
        }
      }

      state.students[index] = { id, name, phone, grade, notes };
      showToast("학생 정보가 수정되었습니다.");
    } else {
      // 신규 등록 모드
      const isDuplicate = state.students.some(s => s.id === id);
      if (isDuplicate) {
        alert("이미 등록된 학번입니다. 고유한 학번을 사용해주세요.");
        return;
      }

      state.students.push({ id, name, phone, grade, notes });
      showToast("새로운 학생이 등록되었습니다.");
    }

    updateTable();
    updateQuickSidebar();
    clearEditForm();
  });

  els.btnDeleteStudent.addEventListener('click', () => {
    if (!state.selectedStudentId) return;
    
    const student = state.students.find(s => s.id === state.selectedStudentId);
    if (!student) return;

    if (confirm(`${student.name} 학생의 정보를 정말 삭제하시겠습니까?`)) {
      state.students = state.students.filter(s => s.id !== state.selectedStudentId);
      showToast("학생 정보가 삭제되었습니다.");
      
      updateTable();
      updateQuickSidebar();
      clearEditForm();
    }
  });
}

// 9. 추천서 빌더 이벤트
function setupBuilderEvents() {
  els.builderStudentSelect.addEventListener('change', () => {
    const studentId = els.builderStudentSelect.value;
    state.selectedStudentId = studentId || null;
    
    if (studentId) {
      const student = state.students.find(s => s.id === studentId);
      if (student) {
        els.builderInfoGrade.textContent = student.grade || '기입 없음';
        els.builderInfoNotes.textContent = student.notes || '기입 없음';
        els.builderStudentInfoCard.style.display = 'block';
        return;
      }
    }
    
    els.builderStudentInfoCard.style.display = 'none';
  });

  els.keywordButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const keyword = btn.getAttribute('data-keyword');
      
      els.keywordButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedKeyword = keyword;

      els.templateHelperText.style.display = 'none';
      els.templatesListContainer.style.display = 'flex';
      
      loadTemplateTexts(keyword);
    });
  });

  els.tempAcademic.addEventListener('click', () => addSentenceToDraft('academic'));
  els.tempRelationship.addEventListener('click', () => addSentenceToDraft('relationship'));
  els.tempConduct.addEventListener('click', () => addSentenceToDraft('conduct'));

  els.btnClearDraft.addEventListener('click', () => {
    els.draftTextarea.value = '';
    updateCharCount();
  });

  els.btnCopyDraft.addEventListener('click', () => {
    const text = els.draftTextarea.value.trim();
    if (!text) {
      alert("복사할 추천서 내용이 비어 있습니다.");
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      showToast("추천서가 클립보드에 복사되었습니다!");
      
      const btnSpan = els.btnCopyDraft.querySelector('span');
      const originalText = btnSpan.textContent;
      btnSpan.textContent = "복사 완료!";
      els.btnCopyDraft.style.backgroundColor = "#047857";
      
      setTimeout(() => {
        btnSpan.textContent = originalText;
        els.btnCopyDraft.style.backgroundColor = "";
      }, 1500);
    }).catch(err => {
      console.error(err);
      alert("클립보드 복사에 실패했습니다.");
    });
  });

  els.draftTextarea.addEventListener('input', updateCharCount);
}

// 10. 한국어 자연스러운 조사 결합기 (은/는 판별)
function getJosa(name, type) {
  if (!name) return "";
  const lastChar = name.charCodeAt(name.length - 1);
  
  if (lastChar < 0xac00 || lastChar > 0xd7a3) {
    return type === '은는' ? '은(는)' : '이(가)';
  }
  
  const hasBatchim = (lastChar - 0xac00) % 28 !== 0;
  
  if (type === '은는') {
    return hasBatchim ? '은' : '는';
  }
  return "";
}

// 11. 템플릿 텍스트 로드 및 학생 이름 치환
function loadTemplateTexts(keyword) {
  const tpl = KEYWORD_TEMPLATES[keyword];
  if (!tpl) return;

  els.tempTextAcademic.textContent = tpl.academic;
  els.tempTextRelationship.textContent = tpl.relationship;
  els.tempTextConduct.textContent = tpl.conduct;
}

// 12. 드래프트에 문장 추가 로직
function addSentenceToDraft(type) {
  if (!state.selectedKeyword) return;
  const keywordTpl = KEYWORD_TEMPLATES[state.selectedKeyword];
  if (!keywordTpl) return;

  let sentence = keywordTpl[type];
  let currentText = els.draftTextarea.value.trim();

  const studentSelect = els.builderStudentSelect;
  const studentId = studentSelect.value;
  let studentName = "";
  
  if (studentId) {
    const student = state.students.find(s => s.id === studentId);
    if (student) {
      studentName = student.name;
    }
  }

  // 첫 문장이고 학생을 선택한 상태라면 이름 주어 자동 보완
  if (currentText.length === 0 && studentName) {
    const josa = getJosa(studentName, '은는');
    sentence = `${studentName}${josa} ${sentence}`;
  }

  // 문장 덧붙이기 (공백 분리)
  if (currentText.length > 0) {
    els.draftTextarea.value = currentText + " " + sentence;
  } else {
    els.draftTextarea.value = sentence;
  }

  updateCharCount();
  showToast("문장이 추가되었습니다.");
}

// 13. 글자 수 카운팅 업데이트
function updateCharCount() {
  const text = els.draftTextarea.value;
  els.charCountVal.textContent = text.length;
}

// 14. 학생 목록 테이블 업데이트 (검색 및 정렬 포함)
function updateTable() {
  const query = els.searchInput.value.toLowerCase().trim();
  const sortOption = els.sortSelect.value;

  let filtered = state.students.filter(s => {
    return s.id.toLowerCase().includes(query) || 
           s.name.toLowerCase().includes(query) || 
           s.phone.toLowerCase().includes(query) || 
           s.grade.toLowerCase().includes(query) || 
           s.notes.toLowerCase().includes(query);
  });

  if (sortOption === 'id-asc') {
    filtered.sort((a, b) => a.id.localeCompare(b.id));
  } else if (sortOption === 'grade-desc') {
    filtered.sort((a, b) => compareGrades(a, b, true));
  } else if (sortOption === 'grade-asc') {
    filtered.sort((a, b) => compareGrades(a, b, false));
  }

  els.studentTableBody.innerHTML = '';
  
  if (filtered.length === 0) {
    const row = document.createElement('tr');
    row.className = 'empty-state-row';
    row.innerHTML = `
      <td colspan="5">
        <div class="empty-state-content">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="empty-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
          <p>${state.students.length === 0 ? '학생 목록이 비어 있습니다.' : '검색 결과에 맞는 학생이 없습니다.'}</p>
        </div>
      </td>
    `;
    els.studentTableBody.appendChild(row);
    return;
  }

  filtered.forEach(s => {
    const tr = document.createElement('tr');
    
    tr.addEventListener('click', () => {
      loadStudentIntoEdit(s.id);
      const editTabBtn = document.querySelector('.tab-btn[data-tab="tab-edit"]');
      if (editTabBtn) editTabBtn.click();
    });

    tr.innerHTML = `
      <td><strong>${s.id}</strong></td>
      <td>${s.name}</td>
      <td class="quick-item-id">${s.phone || '-'}</td>
      <td><span class="badge ${s.grade ? 'badge-edit' : ''}">${s.grade || '-'}</span></td>
      <td style="text-align: left; max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${s.notes || '-'}</td>
    `;
    els.studentTableBody.appendChild(tr);
  });
}

// 15. 한국 내신성적 등급 정렬용 헬퍼
function compareGrades(a, b, desc) {
  const numA = parseFloat(a.grade.replace(/[^0-9.]/g, ''));
  const numB = parseFloat(b.grade.replace(/[^0-9.]/g, ''));

  const hasA = !isNaN(numA);
  const hasB = !isNaN(numB);

  if (hasA && hasB) {
    // desc: 성적 높은 순 (즉 등급 수치가 낮은 순, 1등급 -> 9등급)
    return desc ? numA - numB : numB - numA;
  }
  
  if (hasA && !hasB) return -1;
  if (!hasA && hasB) return 1;

  return desc ? a.grade.localeCompare(b.grade) : b.grade.localeCompare(a.grade);
}

// 16. 수정 페이지의 퀵 사이드바 목록 동기화
function updateQuickSidebar() {
  els.quickStudentList.innerHTML = '';
  
  if (state.students.length === 0) {
    els.quickStudentList.innerHTML = `<div class="quick-item-empty">학생이 없습니다.</div>`;
    return;
  }

  const sorted = [...state.students].sort((a, b) => a.id.localeCompare(b.id));

  sorted.forEach(s => {
    const div = document.createElement('div');
    div.className = 'quick-student-item';
    if (state.selectedStudentId === s.id) {
      div.classList.add('selected');
    }
    
    div.addEventListener('click', () => {
      loadStudentIntoEdit(s.id);
    });

    div.innerHTML = `
      <span>${s.name}</span>
      <span class="quick-item-id">${s.id}</span>
    `;
    els.quickStudentList.appendChild(div);
  });
}

// 17. 학생 정보를 수정 폼에 로딩
function loadStudentIntoEdit(studentId) {
  const student = state.students.find(s => s.id === studentId);
  if (!student) return;

  state.selectedStudentId = student.id;
  
  els.inputStudentId.value = student.id;
  els.inputName.value = student.name;
  els.inputPhone.value = student.phone || '';
  els.inputGrade.value = student.grade || '';
  els.inputNotes.value = student.notes || '';

  els.formTitle.textContent = "학생 정보 수정";
  els.editModeBadge.textContent = "수정 중";
  els.editModeBadge.className = "badge badge-edit";
  els.btnDeleteStudent.style.display = 'inline-flex';
  
  updateQuickSidebar();
}

// 18. 수정 폼 비우기 및 신규 등록 모드 리셋
function clearEditForm() {
  state.selectedStudentId = null;
  els.studentForm.reset();
  
  els.formTitle.textContent = "신규 학생 등록";
  els.editModeBadge.textContent = "신규 작성 중";
  els.editModeBadge.className = "badge badge-new";
  els.btnDeleteStudent.style.display = 'none';

  updateQuickSidebar();
}

// 19. 작성기 탭의 학생 선택 드롭다운 갱신
function updateBuilderStudentSelect() {
  const prevVal = els.builderStudentSelect.value;
  els.builderStudentSelect.innerHTML = `<option value="">-- 학생을 선택해 주세요 --</option>`;

  const sorted = [...state.students].sort((a, b) => a.id.localeCompare(b.id));
  
  sorted.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.id} ${s.name}`;
    els.builderStudentSelect.appendChild(opt);
  });

  if (prevVal && state.students.some(s => s.id === prevVal)) {
    els.builderStudentSelect.value = prevVal;
  } else {
    state.selectedStudentId = null;
    els.builderStudentInfoCard.style.display = 'none';
  }
}

// 20. 토스트 알림 오버레이 노출
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  
  setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2200);
}

// 21. CSV 텍스트 파싱 로직 (따옴표 및 줄바꿈 지원)
function loadCsvData(csvText) {
  const rows = parseCSV(csvText);
  if (rows.length === 0) return;

  const header = rows[0];
  
  let idIdx = 0;
  let nameIdx = 1;
  let phoneIdx = 2;
  let gradeIdx = 3;
  let notesIdx = 4;

  header.forEach((col, idx) => {
    col = col.trim();
    if (col.includes('학번')) idIdx = idx;
    else if (col.includes('이름')) nameIdx = idx;
    else if (col.includes('연락처') || col.includes('전화') || col.includes('휴대폰')) phoneIdx = idx;
    else if (col.includes('성적') || col.includes('학업')) gradeIdx = idx;
    else if (col.includes('특이') || col.includes('사항') || col.includes('메모')) notesIdx = idx;
  });

  const parsedStudents = [];
  
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row.length === 0 || (row.length === 1 && row[0] === "")) continue;

    const id = row[idIdx] ? row[idIdx].trim() : "";
    const name = row[nameIdx] ? row[nameIdx].trim() : "";
    
    if (!id && !name) continue;

    const phone = row[phoneIdx] ? row[phoneIdx].trim() : "";
    const grade = row[gradeIdx] ? row[gradeIdx].trim() : "";
    const notes = row[notesIdx] ? row[notesIdx].trim() : "";

    parsedStudents.push({ id, name, phone, grade, notes });
  }

  state.students = parsedStudents;
  updateTable();
}

function parseCSV(text) {
  const result = [];
  let row = [];
  let col = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          col += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        col += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        row.push(col);
        col = "";
      } else if (char === '\r' || char === '\n') {
        row.push(col);
        col = "";
        if (row.length > 0 && row.some(cell => cell.trim() !== "")) {
          result.push(row);
        }
        row = [];
        if (char === '\r' && nextChar === '\n') {
          i++;
        }
      } else {
        col += char;
      }
    }
  }

  if (col !== "" || row.length > 0) {
    row.push(col);
    if (row.some(cell => cell.trim() !== "")) {
      result.push(row);
    }
  }

  return result;
}

// 22. CSV 직렬화 및 파일 쓰기 통신 (Electron 전용)
async function saveCsvToFile() {
  if (!state.currentFilePath || !window.electronAPI) return;

  const headers = ['학번', '이름', '연락처', '학업성적', '특이사항'];
  const csvRows = state.students.map(s => [s.id, s.name, s.phone, s.grade, s.notes]);
  const csvString = stringifyCSV(headers, csvRows);
  
  const result = await window.electronAPI.writeFile(state.currentFilePath, csvString);
  if (!result.success) {
    throw new Error(result.error);
  }
}

function stringifyCSV(headers, rows) {
  let content = headers.join(',') + '\n';
  
  for (const row of rows) {
    const escapedRow = row.map(cell => {
      let str = String(cell === undefined || cell === null ? "" : cell);
      str = str.replace(/"/g, '""');
      if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
        str = `"${str}"`;
      }
      return str;
    }).join(',');
    
    content += escapedRow + '\n';
  }
  return content;
}
