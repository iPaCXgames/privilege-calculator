const genderPrefix = document.getElementsByName("genderPrefix");
const allyRadios = document.getElementsByName("ally");

const output = document.querySelector("#output");

form.gender.addEventListener("change", TogglePrefix);
form.gender.addEventListener("change", ToggleQuestions);
form.submit.addEventListener("click", CalculatePrivelege);

genderPrefix.forEach(prefix => {
    prefix.addEventListener("click", ToggleQuestions);
});

function CalculatePrivelege()
{
    let age = +form.age.value;
    let race = form.race.value;

    let prefix = null;
    genderPrefix.forEach(radio => {
        if(radio.checked)
        {
            prefix = radio.value;
            return;
        }
    });

    let gender = form.gender.value;
    let pronouns = form.pronouns.value;
    let sexuality = form.sexuality.value;
    let religion = form.religion.value;
    let political = form.political.value;

    let height = +form.height.value / 100;
    let weight = +form.weight.value;
    let bmi = weight / (height * height);

    let nationality = form.nationality.value;

    let isCommunist = form.isCommunist.checked;
    let isGinger = form.isGinger.checked;
    let smallPenis = form.smallPenis.checked;
    let isMenopause = form.isMenopause.checked;
    let isHermaphrodite = form.isHermaphrodite.checked;
    let isMental = form.isMental.checked;
    let isDisabled = form.isDisabled.checked;
    let isDumb = form.isDumb.checked;

    let isAlly = false;
    allyRadios.forEach(radio => {
        if(radio.checked)
        {
            if(radio.value == "yes") 
                isAlly = true;
        }
    });

    let score = 0;

    if(age <= 20)
    {
        score -= .5;
    }
    else if(age > 20 && age <= 30)
    {
        score -= .25;
    }
    else if(age > 30 && age <= 65)
    {
        score -= 0;
    }
    else if(age > 65)
    {
        score -= .25;
    }

    switch(race)
    {
    case "white":
        score++;
        break;
    case "hispanic":
        score -= .75;
        break;
    case "mixed":
        score -= .5;
        break;
    default:
        score--;
    }

    if(prefix == "cis")
    {
        switch(gender)
        {
        case "man":
            score++;
            break;
        case "woman":
            score -= .5;
            break;
        }
    }
    else
    {
        switch(gender)
        {
        case "woman":
            score -= 2;
            break;
        case "man": case "non-bonary":
            score--;
            break;
        }
    }

    switch(pronouns)
    {
    case "htst":
        score -= .5;
        break;
    case "tt": case "other":
        score--;
        break;
    }

    switch(sexuality)
    {
    case "straight":
        score++;
        break;
    case "gay":
        score--;
        break;
    case "bisexual": case "pansexual": case "asexual":
        score -= .5;
        break;
    }

    switch(religion)
    {
    case "christian": case "muslim":
        score++;
        break;
    case "atheist":
        score -= .5;
        break;
    case "jewish": case "hindu": case "buddhist":
        score--;
        break;
    }

    switch(political)
    {
    case "l":
        score--;
        break;
    case "cl":
        score -= .5;
        break;
    case "cr":
        score += .75;
        break;
    case "r":
        score++;
        break;
    }

    switch(nationality)
    {
    case "west-europe": case "north-america": case "australia":
        score++;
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

    console.log(bmi);

    if(bmi < 17)
    {
        score -= .5;
    }
    else if(bmi > 27)
    {
        score--;
    }

    if(height < 1.6) score -= .5;
    if(height < 1.4) score -= .5;
    if(height > 1.98) score -= .25;

    if(isCommunist) score -= 2;
    if(isGinger) score -= .25;
    if(smallPenis) score -= .25;
    if(isMenopause) score += .75;
    if(isHermaphrodite) score--;
    if(isMental) score--;
    if(isDisabled) score--;
    if(isDumb) score -= .5;

    if(isAlly) score -= .25;

    output.innerHTML = `<h3>Your privelege score is: ${score}</h3>`;
}

let savedPrefix = "";
function TogglePrefix()
{
    let gender = form.gender.value;

    console.log(savedPrefix);

    genderPrefix.forEach(radio => {
        if(radio.checked)
        {
            savedPrefix = radio.value;
            return;
        }
    });

    switch(gender)
    {
    case "non-binary":
        genderPrefix.forEach(radio => {
            radio.disabled = true;
            radio.checked = false;
        });
        break;
    default:
        genderPrefix.forEach(radio => {
            radio.disabled = false;

            if(radio.value == savedPrefix)
                radio.checked = true;
        });
    }
    
}

function ToggleQuestions()
{
    let gender = form.gender.value;

    let prefix = "";
    genderPrefix.forEach(radio => {
        if(radio.checked)
        {
            prefix = radio.value;
            return;
        }
    });

    if(prefix == "cis")
    {
        switch(gender)
        {
        case "man":
            form.smallPenis.disabled = false;
            form.isMenopause.disabled = true;
            break;
        case "woman":
            form.smallPenis.disabled = true;
            form.isMenopause.disabled = false;
            break;
        }
    }
    else if(savedPrefix == "trans")
    {
        switch(gender)
        {
        case "man":
            form.smallPenis.disabled = true;
            form.isMenopause.disabled = false;
            break;
        case "woman":
            form.smallPenis.disabled = false;
            form.isMenopause.disabled = true;
            break;
        default:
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