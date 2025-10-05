document.addEventListener("DOMContentLoaded", () => {
  // Lấy ra phần "tên file" từ đường dẫn URL hiện tại
  // Ex: http/televisons.html -> current = televisions.html
  let currentPage = window.location.pathname.split("/").pop();

  // Nếu không có tên file (ví dụ chỉ mở "http://localhost/")
  // thì mặc định coi như đang ở "index.html"
  if (currentPage === "") {
    currentPage = "index.html";
  }

  // Tìm tất cả các link trong thanh navbar
  const navLinks = document.querySelectorAll(".navbar a");

  // Duyệt qua từng link để so sánh với trang hiện tại
  navLinks.forEach(link => {
    const linkHref = link.getAttribute("href"); // lấy đường dẫn trong href
    if (linkHref === currentPage) {
      // Nếu trùng với trang hiện tại → thêm class "active"
      link.classList.add("active");
    }
  });
});

//Exercise 4.3
// const svg = d3.select(".responsive-svg-container")
//     .append("svg")
//       .attr("viewBox", "0 0 250 150")
//       .style("border", "1px solid black");

// svg
//   .append("rect")


//Exercise 4.4: Load data from csv

d3.csv("data/clean_tvdata.csv", d => {
  return {
    Brand_Reg: d.Brand_Reg,
    Model_No: d.Model_No,
    Avg_mode_power: +d.Avg_mode_power
  };

}).then(data => {
  console.log(data);
  //Step 1
  const brandModelCount = d3.rollups( //roll up = group by + count
    data,
    v => ({
      modelCount: new Set(v.map(d => d.Model_No)).size, //- new Set giúp đếm số model khác nhau 
      avgPower: d3.mean(v,d => +d.Avg_mode_power) //Tinh trung binh mode power
    }),

    d => d.Brand_Reg //Nhom theo brand
  );

  // Step 2: Chuyển thành mảng đối tượng
  const processed = brandModelCount.map(([Brand_Reg, stats]) => ({ //stats la bien de luu tru [Brands {Count , avgPower}]
    Brand_Reg, 
    count: stats.modelCount,
    avgPower: stats.avgPower
  }));
  //Sau step 1 du lieu se theo dang ["samsung", 12]= > [Brand_Reg: "sumsung", Count: 12]

  // Bước 3: Tìm 5 hãng có nhiều model nhất
  // Sắp xếp giảm dần theo số lượng model
  const sorted = processed.sort((a, b) => d3.descending(a.count, b.count));

  // Lấy top 5 hãng
  const top5 = sorted.slice(0, 5);

  drawBarChart(top5);
  create_powerBarChart(top5);

});

function drawBarChart(data) {
  const svg = d3.select(".modelChart");
  const width = 700;
  const height = 600;
  const margin = { top: 20, right: 20, bottom: 50, left: 50 };

  const x = d3.scaleBand()
    .domain(data.map(d => d.Brand_Reg))
    .range([margin.left, width - margin.right])
    .padding(0.4);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.count)])
    .range([height - margin.bottom, margin.top]);

  svg.selectAll("rect")
    .data(data)
    .enter()
    .append("rect")
    .attr("x", d => x(d.Brand_Reg))
    .attr("y", d => y(d.count))
    .attr("width", x.bandwidth())
    .attr("height", d => height - margin.bottom - y(d.count))
    .attr("fill", "steelblue");

  // Trục X
  svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x));

  // Trục Y
  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y));

  svg.append("text")
  .attr("x", width / 2 + 10)
  .attr("y", margin.top)
  .attr("text-anchor", "middle")
  .attr("font-size", "16px")
  .attr("font-weight", "bold")
  .text("Top 5 brands have the greatest number of models");

  svg.append("text")
  .attr("x", width / 2)
  .attr("y", height - 10)
  .attr("text-anchor", "middle")
  .attr("font-size", "12px")
  .text("Brands");

  svg.append("text")
  .attr("transform", "rotate(-90)")
  .attr("x", -height / 2)
  .attr("y", 15)
  .attr("text-anchor", "middle")
  .attr("font-size", "12px")
  .text("Number of models");

  svg.selectAll("text.label")
  .data(data)
  .enter()
  .append("text")
  .attr("class", "label")
  .attr("x", d => x(d.Brand_Reg) + x.bandwidth() / 2)
  .attr("y", d => y(d.count) - 5) // đặt phía trên cột
  .attr("text-anchor", "middle")
  .attr("font-size", "12px")
  .attr("fill", "black")
  .text(d => d.count);
}

