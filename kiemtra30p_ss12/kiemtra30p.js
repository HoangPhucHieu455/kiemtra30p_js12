
     const students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0 , gender: "Nam"},
  { id: 4, name: "Phạm Thị D",  score: 5.5 ,gender: "Nữ", },
  { id: 5, name: "Hoàng Văn E",  score: 3.8 ,gender: "Nam",},

]

function getFemaleSortedByScore(list) {
  return list
  .filter(s => s.gender === "Nữ")
    .sort((a, b) => b.score - a.score)
}

function getPassedStudentNames(list) {
  return list
    .filter(s => s.score >= 5.0)
    .map(s => s.name)
}



const femaleSorted = getFemaleSortedByScore(students)
console.log("Danh sách nữ (theo điểm giảm dần):", femaleSorted)

const passedNames = getPassedStudentNames(students)
console.log("Danh sách tên sinh viên đạt (score >= 5.0):", passedNames)

