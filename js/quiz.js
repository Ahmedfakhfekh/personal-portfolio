function corrigerQuiz() {
  const reponses = {
    q1: "a",  // Sfax, Tunisia
    q2: "b",  // Software Engineering
    q3: "b",  // International Institute of Technology (IIT)
    q4: "a",  // Smart Skills Academy
    q5: "b",  // A multiplayer VR escape room game
    q6: "c",  // Simulation of Patients in Medicine
    q7: "b",  // Unity
    q8: "b",  // OpenStack
    q9: "b",  // Denkmäler-Tour
    q10: "c"  // C#
  };

  let score = 0;
  const total = Object.keys(reponses).length;
  const messages = [];

  Object.keys(reponses).forEach((question) => {
    const selection = document.querySelector(`input[name="${question}"]:checked`);
    const bonneReponse = reponses[question];

    if (selection && selection.value === bonneReponse) {
      score += 1;
    } else {
      messages.push(`Question ${question.replace("q", "")}: réponse correcte = ${bonneReponse}`);
    }
  });

  const resultat = document.getElementById("resultat");
  const note = `Votre score est : ${score}/${total}`;
  const details = messages.length ? messages.join(" | ") : "Excellent, tout est correct !";
  resultat.textContent = `${note} — ${details}`;
}
