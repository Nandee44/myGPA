const testgrade = {"A":4.0, "B":3.0, "C":2.0};
const courseList = document.getElementById("course-list");

let courseCount = 1;

let courseArray = [];

const createCourseBtn = document.getElementById("add-course");
createCourseBtn.onclick = () => {
 
    courseCount++;
    number = courseCount;
    courseList.insertAdjacentHTML("beforeend", `
    <div class="course" id="course-${number}">
                <input type="text" name="course-name" placeholder="course name">
                <input type="number" value="3">
                <select name="letter-grade">
                    <option value=4>A</option>
                    <option value=3>B</option>
                    <option value=2>C</option>
                </select>
                <button class="delete-course">X</button>
            </div>
    `);
};
    