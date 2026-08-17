// =========================
// chart.js
// =========================

let chart = null;

function drawChart(sleep, emotion, physical, study) {

    const canvas = document.getElementById("stressChart");

    if (!canvas) return;

    if (chart) {
        chart.destroy();
    }

    const averageSleep = getAverage(categoryData.sleep);
    const averageEmotion = getAverage(categoryData.emotion);
    const averagePhysical = getAverage(categoryData.physical);
    const averageStudy = getAverage(categoryData.study);

    chart = new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "수면",
                "감정",
                "신체",
                "학업"
            ],

            datasets: [

                {
                    label: "내 점수",

                    data: [
                        sleep,
                        emotion,
                        physical,
                        study
                    ]
                },

                {
                    label: "평균",

                    data: [
                        averageSleep,
                        averageEmotion,
                        averagePhysical,
                        averageStudy
                    ]
                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: true

                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    max: 100

                }

            }

        }

    });

}
