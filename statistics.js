// 가상의 사용자 점수 데이터
const scoreData = [
48,55,60,62,58,
71,65,43,52,61,
68,74,57,63,59,
66,70,51,56,64
];

const categoryData = {

sleep:[
45,50,55,60,65,
70,55,60,50,58
],

emotion:[
60,65,70,55,58,
62,66,68,64,60
],

physical:[
40,50,55,60,45,
48,52,54,58,50
],

study:[
70,75,80,65,68,
72,74,76,69,71
]

};

// 평균 계산
function getAverage(data){

    let sum = 0;

    for(let i = 0; i < data.length; i++){

        sum += data[i];

    }

    return Math.round(sum / data.length);

}

function getStandardDeviation(data){

    const average = getAverage(data);

    let sum = 0;

    for(let i = 0; i < data.length; i++){

        sum += Math.pow(data[i] - average, 2);

    }

    const variance = sum / data.length;

    return Math.round(Math.sqrt(variance) * 10) / 10;

}

// 백분위 계산
function getPercentile(score, data){

    let count = 0;

    for(let i = 0; i < data.length; i++){

        if(data[i] <= score){

            count++;

        }

    }

    return Math.round(count / data.length * 100);

}