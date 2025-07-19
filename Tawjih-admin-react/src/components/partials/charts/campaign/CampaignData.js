export var runningCampaign = {
  labels: ["01 Jan", "02 Jan", "03 Jan", "04 Jan", "05 Jan", "06 Jan", "07 Jan"],
  dataUnit: 'Étudiants',
  datasets: [{
    label: "Inscriptions",
    lineTension: .3,
    borderWidth: 1,
    fill: true,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,.15)",
    borderColor: "#fff",
    pointBorderColor: "transparent",
    pointBackgroundColor: "transparent",
    pointHoverBackgroundColor: "#fff",
    pointHoverBorderColor: "#fff",
    pointBorderWidth: 1,
    pointHoverRadius: 4,
    pointHoverBorderWidth: 1,
    pointRadius: 4,
    pointHitRadius: 4,
    data: [110, 150, 135, 145, 160, 175, 180]
  }]
};

export var totalAudience = {
  labels: ["01 Jan", "02 Jan", "03 Jan", "04 Jan", "05 Jan", "06 Jan", "07 Jan"],
  dataUnit: 'Universités',
  datasets: [{
    label: "Universités",
    lineTension: 0,
    borderWidth: 1,
    fill: true,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,.15)",
    borderColor: "#fff",
    pointBorderColor: "transparent",
    pointBackgroundColor: "transparent",
    pointHoverBackgroundColor: "#fff",
    pointHoverBorderColor: "#fff",
    pointBorderWidth: 1,
    pointHoverRadius: 4,
    pointHoverBorderWidth: 1,
    pointRadius: 4,
    pointHitRadius: 4,
    data: [12, 13, 14, 15, 16, 17, 18]
  }]
};

export var newSubscriber = {
  labels: ["01 Jan", "02 Jan", "03 Jan", "04 Jan", "05 Jan", "06 Jan", "07 Jan"],
  dataUnit: 'Consultations',
  datasets: [{
    label: "Consultations",
    lineTension: .3,
    borderWidth: 1,
    fill: true,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,.15)",
    borderColor: "#fff",
    pointBorderColor: "transparent",
    pointBackgroundColor: "transparent",
    pointHoverBackgroundColor: "#fff",
    pointHoverBorderColor: "#fff",
    pointBorderWidth: 1,
    pointHoverRadius: 4,
    pointHoverBorderWidth: 1,
    pointRadius: 4,
    pointHitRadius: 4,
    data: [50, 60, 72, 80, 90, 105, 112]
  }]
};

export var avgRating = {
  labels: ["01 Jan", "02 Jan", "03 Jan", "04 Jan", "05 Jan", "06 Jan", "07 Jan", "08 Jan", "09 Jan", "10 Jan", "11 Jan", "12 Jan", "13 Jan", "14 Jan", "15 Jan"],
  datasets: [{
    label: "Offres",
    borderWidth: 2,
    borderColor: 'transparent',
    hoverBorderColor: 'transparent',
    borderSkipped: 'bottom',
    barPercentage: .8,
    categoryPercentage: .8,
    backgroundColor: Array(15).fill("rgba(255,255,255,.2)"),
    data: [5, 6, 5, 7, 8, 9, 10, 10, 11, 13, 12, 14, 15, 15, 16]
  }]
};

export var performanceOverview = {
  labels: ["01 Jan", "02 Jan", "03 Jan", "04 Jan", "05 Jan", "06 Jan", "07 Jan", "08 Jan", "09 Jan", "10 Jan", "11 Jan", "12 Jan", "13 Jan", "14 Jan", "15 Jan", "16 Jan", "17 Jan", "18 Jan", "19 Jan", "20 Jan", "21 Jan", "22 Jan", "23 Jan", "24 Jan", "25 Jan", "26 Jan", "27 Jan", "28 Jan", "29 Jan", "30 Jan", "31 Jan"],
  dataUnit: 'Activité',
  lineTension: 0,
  datasets: [
    {
      label: "Inscriptions",
      backgroundColor: "transparent",
      borderWidth: 2,
      borderColor: "#f8d94a",
      pointBorderColor: 'transparent',
      pointBackgroundColor: 'transparent',
      pointHoverBackgroundColor: "#fff",
      pointHoverBorderColor: "#f8d94a",
      pointBorderWidth: 2,
      pointHoverRadius: 4,
      pointHoverBorderWidth: 2,
      pointRadius: 4,
      pointHitRadius: 4,
      data: [10, 20, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100, 110, 120, 130, 140, 150, 160, 170, 165, 160, 158, 155, 150, 145, 140, 138, 135, 132, 130, 125]
    },
    {
      label: "Consultations",
      backgroundColor: "transparent",
      borderWidth: 2,
      borderColor: "#FD9722",
      pointBorderColor: 'transparent',
      pointBackgroundColor: 'transparent',
      pointHoverBackgroundColor: "#fff",
      pointHoverBorderColor: "#FD9722",
      pointBorderWidth: 2,
      pointHoverRadius: 4,
      pointHoverBorderWidth: 2,
      pointRadius: 4,
      pointHitRadius: 4,
      data: [5, 10, 15, 20, 30, 35, 40, 45, 50, 60, 65, 70, 75, 80, 82, 85, 88, 90, 92, 94, 96, 98, 100, 105, 110, 115, 118, 120, 122, 125, 130]
    }
  ]
};


export var instagramCampaign = {
  labels : ["01 Jan", "02 Jan", "03 Jan", "04 Jan", "05 Jan", "06 Jan", "07 Jan", "08 Jan", "09 Jan", "10 Jan", "11 Jan", "12 Jan","13 Jan", "14 Jan", "15 Jan", "16 Jan", "17 Jan", "18 Jan", "19 Jan", "20 Jan", "21 Jan", "22 Jan", "23 Jan", "24 Jan", "25 Jan", "26 Jan", "27 Jan", "28 Jan", "29 Jan", "30 Jan", "31 Jan"],
  dataUnit : 'Leads',
  step : 1000,
  zero: false,
  datasets : [{
      label : "Social Campaigns",
      backgroundColor : "rgba(115, 58, 234, .5)",  
      fill:true,
      tension: .1,
      borderWidth:2,
      borderColor : "#f8d94a",
      pointBorderColor: 'transparent',
      pointBackgroundColor: 'transparent',
      pointHoverBackgroundColor: "#fff",
      pointHoverBorderColor: "#f8d94a",   
      pointBorderWidth: 2,
      pointHoverRadius: 4,
      pointHoverBorderWidth: 2,
      pointRadius: 4,
      pointHitRadius: 4,
      data: [2100, 2100, 2100, 2100, 2100, 1800, 1800, 1800, 1800, 1800, 2700, 2700, 2700, 2700, 2400, 2400, 2400, 2400, 3000, 3000, 3000, 3000, 3400, 3400, 3400, 3400, 3400, 3400, 3800, 3800, 3800, 3800]
  }]
};

export var webConvRate = {
  labels : ["01-15 Jan", "16-31 Jan", "01-14 Feb", "15-28 Feb", "01-15 Mar", "16-31 Mar", "01-15 Apr", "16-30 Apr", "01-15 May", "16-30 May", "01-15 Jun", "16-31 Jun",],
  dataUnit : 'Leads',
  step : 10,
  datasets : [{
      backgroundColor : "rgba(242, 66, 110, .5)",
      label : "Conv Rate",
      fill:true,
      tension: .4,
      borderWidth:2,
      borderColor : "#F2426E",
      pointBorderColor: 'transparent',
      pointBackgroundColor: 'transparent',
      pointHoverBackgroundColor: "#fff",
      pointHoverBorderColor: "#F2426E",
      pointBorderWidth: 2,
      pointHoverRadius: 4,
      pointHoverBorderWidth: 2,
      pointRadius: 4,
      pointHitRadius: 4,
      data: [20, 28, 25, 19, 24, 31, 42, 33, 35, 62, 54, 53]
  }]
};
