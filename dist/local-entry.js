// Local navigation only; no authentication service or network request.
(() => {
  const params = new URLSearchParams(location.search);
  if (!params.has('topic') && !params.has('special')) return;
  try {
    const previous = JSON.parse(localStorage.getItem('syllabus-navigation') || '{"state":{},"version":0}');
    if (params.has('special')) {
      const id = params.get('special');
      if (!['upgrading-to-tailwind-css-v4', 'enhancing-your-software-engineering-portfolio'].includes(id)) return;
      Object.assign(previous.state, {selectedSpecialModuleItemId: id, specialModuleStepIndex: 0, isViewingTopic: false});
    } else {
      const indices = params.get('topic').split(',').map(Number);
      const step = Number(params.get('step') || 0);
      if (indices.length !== 3 || ![...indices, step].every(n => Number.isInteger(n) && n >= 0 && n < 2000)) return;
      Object.assign(previous.state, {currentModuleIndex: indices[0], currentWeekIndex: indices[1],
        currentTopicIndex: indices[2], currentStepIndex: step, isViewingTopic: true,
        isFocusMode: false, selectedSpecialModuleItemId: null});
    }
    localStorage.setItem('syllabus-navigation', JSON.stringify(previous));
  } catch (error) { console.warn('Could not restore local navigation', error); }
})();
