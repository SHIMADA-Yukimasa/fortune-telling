const container = document.getElementById('container')
const input = document.getElementById('year');
let  initialDate = new Date();
initialDate.setDate(initialDate.getDate() + 182);
input.value = initialDate.getFullYear();
const wareki1 = document.getElementById('wareki1');
const wareki2 = document.getElementById('wareki2');
const seireki = document.getElementById("seireki");
const etoList = "子丑寅卯辰巳午未申酉戌亥".split('');
const kuseiList = "九紫火星,八白土星,七赤金星,六白金星,五黄土星,四緑木星,三碧木星,二黒土星,一白水星".split(',');
const kansuji = "〇一二三四五六七八九".split('');
const yakudosi = new Set("1,3,5,7,13,19,25,32,33,34,37,41,42,43,49,60,61,62,64,70,73,77,80,85,88,90,97,99".split(',').map(i => parseInt(i, 10)));
const warekiFormatter = new Intl.DateTimeFormat('ja-JP-u-ca-japanese', {era: 'long', year: 'numeric'});

const getWareki = date => {
    const parts = warekiFormatter.formatToParts(date);
    const era = parts.find(part => part.type === 'era').value;
    const year = parts.find(part => part.type === 'year').value;

    return {era, year: year === '1' ? '元' : year};
};

input.onchange = () => {
    const thisYear = parseInt(input.value, 10);

    const {era, year} = getWareki(new Date(thisYear, 11, 31, 0, 0, 0));
    wareki1.innerText = `${era}${year}`;
    const numericYear = parseInt(year, 10);
    const widthAdjust = numericYear > 9 && numericYear < 100 ? "width-adjust" : "";
    wareki2.innerHTML = `
    ${era}<span class="tcy ${widthAdjust}">${year}</span>年の運勢`;

    seireki.innerText = thisYear.toString().split('').map(i => {
       return kansuji[parseInt(i, 10)];
    }).join('') + "年";


    container.innerHTML = `
         <div class="hosi">●</div>
         <div class="hosi">◑</div>
         <div class="hosi">○</div>
         <div class="hosi">◐</div>
         <div class="hosi">○</div>
         <div class="hosi">●</div>
         <div class="hosi">●</div>
         <div class="hosi">◑</div>
         <div class="hosi">○</div>

         <div class="kusei">${kuseiList[(thisYear + 7) % 9]}</div>
         <div class="kusei">${kuseiList[(thisYear + 6) % 9]}</div>
         <div class="kusei">${kuseiList[(thisYear + 5) % 9]}</div>
         <div class="kusei">${kuseiList[(thisYear + 4) % 9]}</div>
         <div class="kusei">${kuseiList[(thisYear + 3) % 9]}</div>
         <div class="kusei">${kuseiList[(thisYear + 2) % 9]}</div>
         <div class="kusei">${kuseiList[(thisYear + 1) % 9]}</div>
         <div class="kusei">${kuseiList[(thisYear + 0) % 9]}</div>
         <div class="kusei">${kuseiList[(thisYear + 8) % 9]}</div>

    `;

    for (let i = 91; i > 0; i = i - 9) {
        for (let j = 0; j < 9; j++) {
            const age = i + j;
            const date = new Date(thisYear - age + 1, 11, 31, 0, 0 , 0);
            const {era, year: nen} = getWareki(date);
            const eto = etoList[(thisYear - age + 9) % 12];
            const yaku = yakudosi.has(age) ? " yaku": "";
            const ad = thisYear - age + 1;

            container.innerHTML += `
            <div class="hosi-mawari${yaku}">
                <div class="ac ad${ad}">${ad}</div>
                <div class="era ${era}">${era}</div>
                <div class="nen nen${nen}">${nen}年</div>
                <div class="age age${age}">${age}歳</div>
                <div class="eto ${eto}">${eto}</div>
            </div>
            `

        }
    }
}

input.onchange();