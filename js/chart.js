//Bar chart question 1
var canvasElement =document.getElementById("tvtechChart");
var config = {
    type: "bar",
    data: {
        labels: ["LCD", "LCD (LED)", "OLED"], 
        datasets: [
            { 
                label: "Number of TV screens", 
                data: [460, 3785, 316],
                backgroundColor: [
                    "rgba(255, 159, 64, 0.2)", //orange
                    "rgba(255, 159, 64, 0.2)", //orange
                    "rgba(255, 159, 64, 0.2)", //orange
                ]
            }
        ],
    }
}

var tvtechChart = new Chart(canvasElement, config)

//Horizontal bar chart question 2
const ctx = document.getElementById('tvscreensizeChart').getContext('2d');
  const myHorizontalChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['16-19', '20-28', '31-39', '40-49', '50-58', '61-67', '70-79', '82-88', '97-99', '100-116'],
      datasets: [{
        label: 'Number of TVs',
        data: [22, 217, 305, 607, 1221, 870, 764, 425, 74, 56],
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }]
    },
    options: {
      indexAxis: 'y', // Đây là dòng quan trọng để chuyển sang biểu đồ ngang
      responsive: true,
      scales: {
        x: {
            grid: {display: true //Xoa grid
            },
          beginAtZero: true
        }
      }
    }
  });

 


 //Bar chart tv power consume chart
    var canvasElement =document.getElementById("tvpowerconsumeChart");
    var config = {
        type: "bar",
        data: {
            labels: ["LCD", "LCD (LED)", "OLED"], 
            datasets: [
                { 
                    label: "Average mode power consume", 
                    data: [81.965, 120.7, 132.62],
                    backgroundColor: [
                        "rgba(54, 162, 235, 0.2)", //dark blue
                        "rgba(54, 162, 235, 0.2)", //dark blue
                        "rgba(54, 162, 235, 0.2)", //dark blue
                    ]
                }
            ],
        }
    }
    var tvpowerconsumeChart = new Chart(canvasElement, config)