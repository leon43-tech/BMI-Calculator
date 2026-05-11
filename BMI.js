function calculation() {

    let height = parseFloat(document.getElementById('height-bar').value);
    let weight = parseFloat(document.getElementById('weight-bar').value);

    let unit = document.getElementById('unit').value;

    let bmi;

    // kg + cm
    if(unit == "kgcm")
    {
        bmi = (weight * 10000) / (height * height);
    }

    // kg + meter
    else if(unit == "kgm")
    {
        bmi = weight / (height * height);
    }

    // lbs + inch
    else if(unit == "lbsin")
    {
        bmi = (weight * 703) / (height * height);
    }

    // kg + feet
    else if(unit == "kgft")
    {
        let heightInMeter = height * 0.3048;
        bmi = weight / (heightInMeter * heightInMeter);
    }

    // show bmi value
    document.getElementById('bmi-value').innerText = bmi.toFixed(2);

    // weight condition
    let condition = document.getElementById('BMI');

    if(bmi < 18.5)
    {
        condition.innerText = "Underweight";
    }
    else if(bmi < 24.9)
    {
        condition.innerText = "Normal";
    }
    else if(bmi < 29.9)
    {
        condition.innerText = "Overweight";
    }
    else
    {
        condition.innerText = "Obese";
    }
}

