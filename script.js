// =====================
// MindCheck V1.0
// =====================


// 선택지
const choices = [
	"전혀 아니다",
	"아니다",
	"보통이다",
	"그렇다",
	"매우 그렇다"
];

let currentQuestion = 0;
let answers = [];
let categoryScore = {

    sleep:0,

    emotion:0,

    physical:0,

    study:0

};

// 버튼 연결
document.getElementById("startButton").addEventListener("click", startTest);
document.getElementById("restartButton").addEventListener("click", restart);
document.getElementById("pdfButton").addEventListener("click", savePDF);

// 검사 시작
function startTest(){

	document.getElementById("startScreen").style.display = "none";
	document.getElementById("questionScreen").style.display = "block";

	showQuestion();

}

// 질문 표시
function showQuestion(){

	document.getElementById("progress").innerHTML =
		(currentQuestion + 1) + " / " + questions.length;

	document.getElementById("question").innerHTML =
    questions[currentQuestion].text;

	const area = document.getElementById("choices");

	area.innerHTML = "";

	for(let i=0;i<choices.length;i++){

		const btn = document.createElement("button");

		btn.innerHTML = choices[i];

		btn.className = "choice";

		btn.onclick = function(){

			answers.push(i);
			
			const category =
			questions[currentQuestion].category;

			categoryScore[category] += i;

			currentQuestion++;

			if(currentQuestion < questions.length){

				showQuestion();

			}else{

				showResult();

			}

		}

		area.appendChild(btn);

	}

}

// 결과
function showResult(){

	document.getElementById("questionScreen").style.display="none";

	document.getElementById("resultScreen").style.display="block";

	let total = 0;

	for(let i=0;i<answers.length;i++){

		total += answers[i];

	}

	const score = Math.round(total / (questions.length * 4) * 100);

	//saveHistory(score);

	document.getElementById("score").innerHTML =
		score + "점";

	let level = "";
	let recommendation = "";

	if(score < 25){

		level = "😊 낮음";

		recommendation =
		"현재 스트레스 수준이 낮습니다.<br><br>" +
		"✔ 지금의 생활 습관을 유지하세요.<br>" +
		"✔ 충분한 수면을 취하세요.";

	}

	else if(score < 50){

		level = "🙂 보통";

		recommendation =
		"가벼운 스트레스가 있습니다.<br><br>" +
		"✔ 하루 20분 산책하기<br>" +
		"✔ 좋아하는 음악 듣기";

	}

	else if(score < 75){

		level = "😥 높음";

		recommendation =
		"스트레스가 높은 편입니다.<br><br>" +
		"✔ 30분 운동하기<br>" +
		"✔ 친구와 대화하기<br>" +
		"✔ 충분한 휴식";

	}

	else{

		level = "😣 매우 높음";

		recommendation =
		"스트레스가 매우 높은 상태입니다.<br><br>" +
		"✔ 충분한 휴식<br>" +
		"✔ 가족과 대화하기<br>" +
		"✔ 학교 상담 선생님과 상담하기";

	}

	document.getElementById("level").innerHTML = level;
// 각 영역 점수(100점 환산)

const sleepPercent =
Math.round(categoryScore.sleep / 20 * 100);

const emotionPercent =
Math.round(categoryScore.emotion / 20 * 100);

const physicalPercent =
Math.round(categoryScore.physical / 20 * 100);

const studyPercent =
Math.round(categoryScore.study / 20 * 100);

// 화면 출력

document.getElementById("sleepScore").innerHTML =
sleepPercent + "점";

document.getElementById("emotionScore").innerHTML =
emotionPercent + "점";

document.getElementById("physicalScore").innerHTML =
physicalPercent + "점";

document.getElementById("studyScore").innerHTML =
studyPercent + "점";

drawChart(
    sleepPercent,
    emotionPercent,
    physicalPercent,
    studyPercent
);

const scores = {

    "😴 수면": sleepPercent,

    "🧠 감정": emotionPercent,

    "💪 신체": physicalPercent,

    "📚 학업": studyPercent

};

let highest = "";

let highestValue = -1;

for(const key in scores){

    if(scores[key] > highestValue){

        highestValue = scores[key];

        highest = key;

    }

}

document.getElementById("highestCategory").innerHTML =
highest;
if(highest === "😴 수면"){

    recommendation +=
    "<br><br>😴 취침 시간을 일정하게 유지해 보세요.";

}

else if(highest === "🧠 감정"){

    recommendation +=
    "<br><br>🧠 명상이나 심호흡을 해보세요.";

}

else if(highest === "💪 신체"){

    recommendation +=
    "<br><br>💪 가벼운 스트레칭을 추천합니다.";

}

else{

    recommendation +=
    "<br><br>📚 공부 중간마다 10분 휴식을 가져보세요.";

}

// 평균 계산

const average = getAverage(scoreData);

document.getElementById("averageScore").innerHTML =
average + "점";

const standardDeviation =
getStandardDeviation(scoreData);

document.getElementById("standardDeviation").innerHTML =
standardDeviation + "점";

const percentile =
getPercentile(score, scoreData);

document.getElementById("percentile").innerHTML =
percentile + "%";

const difference = score - average;

let message = "";

if(difference > 0){
    message += "▲ 평균보다 " + difference + "점 높습니다.<br><br>";
}
else if(difference < 0){
    message += "▼ 평균보다 " + Math.abs(difference) + "점 낮습니다.<br><br>";
}
else{
    message += "평균과 같습니다.<br><br>";
}

if(Math.abs(difference) > standardDeviation){
    message += "📈 평균보다 상당히 높은 스트레스 수준입니다.";
}
else if(difference > 0){
    message += "📊 평균보다 약간 높은 스트레스 수준입니다.";
}
else if(difference < -standardDeviation){
    message += "📉 평균보다 상당히 낮은 스트레스 수준입니다.";
}
else{
    message += "📊 평균과 비슷한 스트레스 수준입니다.";
}

if(percentile >= 90){

    message += "<br><br>😣 매우 높은 스트레스 수준입니다.";

}
else if(percentile >= 70){

    message += "<br><br>😥 비교적 높은 스트레스 수준입니다.";

}
else if(percentile >= 40){

    message += "<br><br>🙂 평균적인 스트레스 수준입니다.";

}
else{

    message += "<br><br>😊 비교적 낮은 스트레스 수준입니다.";

}

document.getElementById("compareText").innerHTML = message;

	document.getElementById("recommendation").innerHTML =
		recommendation;

}

// 다시 검사
function restart(){

	currentQuestion = 0;

	answers = [];

	categoryScore = {

    sleep:0,

    emotion:0,

    physical:0,

    study:0

};

// ======================
// PDF 저장
// ======================

document.getElementById("pdfButton").addEventListener("click", savePDF);

function savePDF(){

    const element = document.getElementById("resultScreen");

    const option = {

        margin: 10,

        filename: "MindCheck_검사결과.pdf",

        image: {
            type: "jpeg",
            quality: 1
        },

        html2canvas: {
            scale: 2
        },

        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        }

    };

    html2pdf().set(option).from(element).save();

}

	document.getElementById("resultScreen").style.display = "none";

	document.getElementById("startScreen").style.display = "block";

}

function getPercentile(score, data){

    let count = 0;

    for(let i = 0; i < data.length; i++){

        if(data[i] <= score){

            count++;

        }

    }

    return Math.round(count / data.length * 100);

}

async function savePDF(){

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF("p","mm","a4");

    const target = document.getElementById("resultScreen");

    const canvas = await html2canvas(target,{

        scale:2

    });

    const img = canvas.toDataURL("image/png");

    const width = 190;

    const height = canvas.height * width / canvas.width;

    pdf.addImage(

        img,

        "PNG",

        10,

        10,

        width,

        height

    );

    pdf.save("MindCheck_Report.pdf");

}