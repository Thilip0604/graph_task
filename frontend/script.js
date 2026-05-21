let chart;

async function loadChart() {

  const res = await fetch(
    'http://localhost:3000/graph'
  );

  const data = await res.json();

  const labels = data.map(item => item.x);

  const values = data.map(item => item.y);

  const ctx = document
    .getElementById('myChart');

  if(chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: 'bar',

    data: {
      labels: labels,

      datasets: [{
        label: 'Graph Data',
        data: values
      }]
    }
  });
}

async function addData() {

  const x = document.getElementById('x').value;

  const y = document.getElementById('y').value;

  await fetch(
    'http://localhost:3000/graph',
    {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        x,
        y
      })
    }
  );

  loadChart();
}

loadChart();