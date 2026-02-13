const cells = document.querySelectorAll('.clickable');

cells.forEach(cell => {
  cell.classList.add('empty'); // ابتدا خالیه
  cell.addEventListener('click', () => {
    if(cell.classList.contains('empty')) {
      cell.textContent = '✅';
      cell.classList.remove('empty');
      cell.classList.add('done');
    } else if(cell.classList.contains('done')) {
      cell.textContent = '❌';
      cell.classList.remove('done');
      cell.classList.add('fail');
    }else if(cell.classList.contains('fail')) {
      cell.textContent = '';
      cell.classList.remove('fail');
      cell.classList.add('empty');
    }
  });
});