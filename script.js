// Jam & tahun footer
const elJam = document.getElementById('jamTanggal');
const elYear = document.getElementById('year');
if (elYear) elYear.textContent = new Date().getFullYear();

function fmt(n){ return n.toString().padStart(2,'0'); }
function tick(){
  const d = new Date();
  const t = `${fmt(d.getHours())}:${fmt(d.getMinutes())}:${fmt(d.getSeconds())}`;
  const hari = d.toLocaleDateString('id-ID', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  if (elJam) elJam.textContent = `${hari} • ${t}`;
}
setInterval(tick, 1000); tick();

// Highlight menu aktif saat diklik
document.querySelectorAll('.menu .btn').forEach(a=>{
  a.addEventListener('click', (e)=>{
    document.querySelectorAll('.menu .btn').forEach(b=>b.classList.remove('active'));
    a.classList.add('active');
  });
});
