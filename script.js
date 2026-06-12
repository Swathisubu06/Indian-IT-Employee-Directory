const results = document.getElementById("results");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const search = document.getElementById("search");

let employees = [];

const companies = [
  "TCS",
  "Infosys",
  "Wipro",
  "HCL",
  "Tech Mahindra",
  "Zoho",
  "Reliance",
  "Flipkart",
  "Paytm",
  "Freshworks"
];

async function fetchEmployees() {

  try {

    loading.style.display = "block";
    error.textContent = "";

    const response = await fetch(
      "https://randomuser.me/api/?results=20&nat=in"
    );

    if(!response.ok){
      throw new Error("Failed to fetch employee data");
    }

    const data = await response.json();

    employees = data.results.map((user,index)=>{

      const company =
        companies[index % companies.length];

      const firstName =
        user.name.first.toLowerCase();

      const email =
        `${firstName}${100+index}${company.toLowerCase().replace(/\s/g,'')}@gmail.com`;

      return{
        name:
          `${user.name.first} ${user.name.last}`,
        city:
          user.location.city,
        phone:
          user.phone,
        image:
          user.picture.large,
        company,
        email
      };
    });

    displayEmployees(employees);

  } catch(err){

    error.textContent = err.message;

  } finally{

    loading.style.display = "none";

  }
}

function displayEmployees(data){

  results.innerHTML = data.map(emp => `

    <div class="card">

      <div class="avatar">
  ${emp.name
    .split(" ")
    .map(word => word[0])
    .join("")
    .slice(0,2)}
</div>

      <h3>${emp.name}</h3>

      <p>📧 ${emp.email}</p>

      <p>🏢 ${emp.company}</p>

      <p>📍 ${emp.city}</p>

      <p>📞 ${emp.phone}</p>

    </div>

  `).join("");

}

search.addEventListener("input",(e)=>{

  const value =
    e.target.value.toLowerCase();

  const filtered =
    employees.filter(emp =>
      emp.name.toLowerCase().includes(value)
    );

  displayEmployees(filtered);

});

fetchEmployees();