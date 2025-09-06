const genderPrefix = document.getElementsByName("genderPrefix");
const allyRadios = document.getElementsByName("ally");

const resultScreen = document.querySelector("#result-main");
const resultMeter = document.querySelector("#result-meter");
const meterHand = document.querySelector("#meter-hand");
const bmiScore = document.querySelector("#bmi-score");

const output = document.querySelector("#result-output");

form.gender.addEventListener("change", TogglePrefix);
form.gender.addEventListener("change", ToggleQuestions);

CalculateBMI();
form.height.addEventListener("change", CalculateBMI);
form.weight.addEventListener("change", CalculateBMI);

form.submit.addEventListener("click", CalculatePrivilege);

genderPrefix.forEach(prefix => {
    prefix.addEventListener("click", ToggleQuestions);
});

let lastScore = 0;

window.addEventListener("resize", () => {
    if(resultScreen.style.display != "none")
    {
        SetupResultMeter(lastScore);
    }
})

function CalculatePrivilege()
{
    let data = GetData(form);

    let rawScore = GetRawScore(data);
    let minRawScore = GetRawScore(Data.createMinReal());
    let maxRawScore = GetRawScore(Data.createMax());

    let score = RemapScore(rawScore, minRawScore, maxRawScore, -10, 10);

    output.textContent = score;

    SetupResultScreen(score);
    lastScore = score;
}

function SetupResultScreen(score)
{
    resultScreen.style.display = "block";

    SetupResultMeter(score);

    output.scrollIntoView({
        behavior: "smooth"
    });
}

function SetupResultMeter(score)
{
    const rect = resultMeter.getBoundingClientRect();
    const width = rect.width;

    let offset = Remap(score, -10, 10, -width/2, width/2);
    meterHand.style.right = `${-offset}px`;
}

function GetRawScore(data)
{
    let score = 0;

    if(data.age <= 20)
    {
        score -= 1;
    }
    else if(data.age > 20 && data.age <= 30)
    {
        score -= .35;
    }
    else if(data.age > 30 && data.age <= 65)
    {
        score -= 0;
    }
    else if(data.age > 65)
    {
        score -= .5;
    }

    switch(data.race)
    {
    case "white":
        score++;
        break;
    case "hispanic":
        score -= 1;
        break;
    case "mixed":
        score -= .75;
        break;
    case "black": case "asian":
        score -= 2;
        break;
    }

    if(data.prefix == "cis")
    {
        switch(data.gender)
        {
        case "man":
            score += 1.5;
            break;
        case "woman":
            score -= .75;
            break;
        }
    }
    else
    {
        switch(data.gender)
        {
        case "woman":
            score -= 4;
            break;
        case "man": case "non-binary":
            score -= 2.5;
            break;
        }
    }

    switch(data.pronouns)
    {
    case "htst":
        score -= .75;
        break;
    case "tt": case "other":
        score -= 1.5;
        break;
    }

    switch(data.sexuality)
    {
    case "straight":
        score += 2;
        break;
    case "gay":
        score -= 3;
        break;
    case "bisexual": case "pansexual": case "asexual":
        score -= 1.25;
        break;
    }

    switch(data.religion)
    {
    case "christian": case "muslim":
        score += 2;
        break;
    case "atheist":
        score -= .5;
        break;
    case "jewish": case "hindu": case "buddhist":
        score -= 1.75;
        break;
    }

    switch(data.political)
    {
    case "l":
        score -= 1.5;
        break;
    case "cl":
        score -= .5;
        break;
    case "cr":
        score += .75;
        break;
    case "r":
        score += 1.5;
        break;
    }

    switch(data.nationality)
    {
    case "west-europe": case "north-america": case "australia":
        score += .75;
        break;
    case "east-europe":
        score += .5;
        break;
    case "south-america":
        score -= .5;
        break;
    case "asia": case "africa":
        score--;
        break;
    }

    if(data.bmi < 17)
    {
        score -= .5;
    }
    else if(data.bmi > 27 && data.bmi < 30)
    {
        score -= .5;
    }
    else if(data.bmi > 30)
    {
        score--;
    }

    if(data.height < 1.6) score -= .15;
    if(data.height < 1.4) score -= .15;
    if(data.height > 1.98) score -= .15;

    if(data.isCommunist) score -= 2;
    if(data.isGinger) score -= .1;
    if(data.smallPenis) score -= .15;
    if(data.isMenopause) score += .75;
    if(data.isIntersex) score--;
    if(data.isMental) score -= .35;
    if(data.isDisabled) score--;
    if(data.isDumb) score -= .25;

    if(data.isAlly) score -= .25;

    return score;
}

function GetData(targetForm)
{
    let data = Data.fromForm(targetForm);
    //console.log(data.toString());
    return data;
}

function RemapScore(value, min1, max1, min2, max2)
{
    const fraction = (value - min1) / (max1 - min1);
    return (min2 + fraction * (max2 - min2)).toFixed(2);
}

function Remap(value, min1, max1, min2, max2)
{
    const fraction = (value - min1) / (max1 - min1);
    return (min2 + fraction * (max2 - min2));
}

function CalculateBMI()
{
    let h = +form.height.value / 100;
    let w = +form.weight.value;

    let bmi = w / (h * h);

    bmiScore.textContent = bmi.toFixed(2);
}

class Data
{
    constructor({
        age,
        race,
        prefix,
        gender,
        pronouns,
        sexuality,
        religion,
        political,
        nationality,
        height,
        weight,
        isCommunist,
        isGinger,
        smallPenis,
        isMenopause,
        isIntersex,
        isMental,
        isDisabled,
        isDumb,
        isAlly
    })
    {
        this.age = age;
        this.race = race;
        this.prefix = prefix;
        this.gender = gender;
        this.pronouns = pronouns;
        this.sexuality = sexuality;
        this.religion = religion;
        this.political = political;
        this.nationality = nationality;

        this.height = height;
        this.weight = weight;
        this.bmi = this.weight / (this.height * this.height);

        this.isCommunist = !!isCommunist;
        this.isGinger = !!isGinger;
        this.smallPenis = !!smallPenis;
        this.isMenopause = !!isMenopause;
        this.isIntersex = !!isIntersex;
        this.isMental = !!isMental;
        this.isDisabled = !!isDisabled;
        this.isDumb = !!isDumb;
        this.isAlly = !!isAlly;
    }

    toString() {
        return `
            Form Results:

            Age: ${this.age}
            Race: ${this.race}
            Prefix: ${this.prefix}
            Gender: ${this.gender}
            Pronouns: ${this.pronouns}
            Sexuality: ${this.sexuality}
            Religion: ${this.religion}
            Political: ${this.political}
            Nationality: ${this.nationality}

            Height: ${(this.height * 100).toFixed(1)} cm
            Weight: ${this.weight} kg
            BMI: ${this.bmi.toFixed(2)}

            Is Communist: ${this.isCommunist}
            Is Ginger: ${this.isGinger}
            Has Small Penis: ${this.smallPenis}
            Is Menopause: ${this.isMenopause}
            Is Intersex: ${this.isIntersex}
            Is Mental: ${this.isMental}
            Is Disabled: ${this.isDisabled}
            Is Dumb: ${this.isDumb}
            Is Ally: ${this.isAlly}
                    `.trim();
    }

    static fromForm(form)
    {
        const prefix = [...genderPrefix].find(r => r.checked)?.value || null;
        const isAlly = [...allyRadios].find(r => r.checked)?.value === "yes";

        const height = +form.height.value / 100;
        const weight = +form.weight.value;

        return new Data({
            age: +form.age.value,
            race: form.race.value,
            prefix: prefix,
            gender: form.gender.value,
            pronouns: form.pronouns.value,
            sexuality: form.sexuality.value,
            religion: form.religion.value,
            political: form.political.value,
            nationality: form.nationality.value,

            height: height,
            weight: weight,

            isCommunist: form.isCommunist.checked,
            isGinger: form.isGinger.checked,
            smallPenis: form.smallPenis.checked,
            isMenopause: form.isMenopause.checked,
            isIntersex: form.isIntersex.checked,
            isMental: form.isMental.checked,
            isDisabled: form.isDisabled.checked,
            isDumb: form.isDumb.checked,
            isAlly: isAlly
        });
    }

    static createMax()
    {
        return new Data({
            age: 35,
            race: "white",
            prefix: "cis",
            gender: "man",
            pronouns: "hhss",
            sexuality: "straight",
            religion: "christian",
            political: "r",
            nationality: "north-america",

            height: 1.8,
            weight: 70,

            isCommunist: false,
            isGinger: false,
            smallPenis: false,
            isMenopause: false,
            isIntersex: false,
            isMental: false,
            isDisabled: false,
            isDumb: false,
            isAlly: false
        });
    }

    static createMin()
    {
        return new Data({
            age: 18,
            race: "black",
            prefix: "trans",
            gender: "woman",
            pronouns: "other",
            sexuality: "gay",
            religion: "jewish",
            political: "l",
            nationality: "asia",

            height: 1.8,
            weight: 100,
            bmi: 30,

            isCommunist: true,
            isGinger: true,
            smallPenis: true,
            isMenopause: false,
            isIntersex: true,
            isMental: true,
            isDisabled: true,
            isDumb: true,
            isAlly: true
        });
    }

    static createMinReal()
    {
        return new Data({
            age: 18,
            race: "mixed",
            prefix: "trans",
            gender: "woman",
            pronouns: "other",
            sexuality: "gay",
            religion: "atheist",
            political: "l",
            nationality: "east-europe",

            height: 1.8,
            weight: 100,
            bmi: 30,

            isCommunist: false,
            isGinger: false,
            smallPenis: false,
            isMenopause: false,
            isIntersex: false,
            isMental: true,
            isDisabled: false,
            isDumb: false,
            isAlly: true
        });
    }
}

let savedPrefix = "";
function TogglePrefix() 
{
    const gender = form.gender.value;
    const selectedRadio = Array.from(genderPrefix).find(r => r.checked);

    if(selectedRadio) 
    {
        savedPrefix = selectedRadio.value;
    }

    if(gender === "non-binary") 
    {
        genderPrefix.forEach(r => {
            r.disabled = true;
            r.checked = false;
        });
    }
    else
    {
        genderPrefix.forEach(r => {
            r.disabled = false;
            r.checked = r.value === savedPrefix;
        });
    }
}

function ToggleQuestions() 
{
    const gender = form.gender.value;
    const currentPrefix = Array.from(genderPrefix).find(r => r.checked)?.value || "";

    if(currentPrefix === "cis") 
    {
        if(gender == "woman")
        {
            form.isMenopause.disabled = false;
            form.smallPenis.disabled = true;

            if(form.smallPenis.checked)
                form.smallPenis.checked = false;
        }
        else if(gender == "man")
        {
            form.isMenopause.disabled = true;
            form.smallPenis.disabled = false;

            if(form.isMenopause.checked)
                form.isMenopause.checked = false
        }
    } 
    else if(currentPrefix === "trans") 
    {
        if(gender === "man") 
        {
            form.smallPenis.disabled = true;
            form.smallPenis.checked = false;

            form.isMenopause.disabled = false;
        } 
        else if(gender === "woman") 
        {
            form.smallPenis.disabled = false;

            form.isMenopause.disabled = true;
            form.isMenopause.checked = false;
        } 
        else 
        {
            form.smallPenis.disabled = false;
            form.isMenopause.disabled = false;
        }
    } 
    else 
    {
        form.smallPenis.disabled = false;
        form.isMenopause.disabled = false;
    }
}

