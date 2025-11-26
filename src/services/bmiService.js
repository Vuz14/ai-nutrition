export const calculateBMI = (weight, height) => {
  return weight / (height / 100) ** 2
}

export const calculateBMR = (weight, height, age, gender) => {
  if (gender === "male") {
    return 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
  } else {
    return 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age
  }
}

export const calculateTDEE = (bmr, activityLevel) => {
  return bmr * Number.parseFloat(activityLevel)
}

export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return "Underweight"
  if (bmi < 25) return "Normal Weight"
  if (bmi < 30) return "Overweight"
  return "Obese"
}
