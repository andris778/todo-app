import Diary from './Diary';

function DiariesList() {
  const diaries = [
    {
      id: 1,
      title: "Pirmā diena",
      body: "Šodien sāku mācīties React.",
      date: "2027-01-01",
    },
    {
      id: 2,
      title: "Otrā diena",
      body: "Izveidoju savu pirmo komponenti.",
      date: "2027-01-02",
    },
    {
      id: 3,
      title: "Trešā diena",
      body: "Sapratu, kā darbojas props.",
      date: "2027-01-03",
    },
  ];

  return (
    <div>
      <h2>Dienasgrāmatas ieraksti</h2>
      {diaries.map((diary) => {
        return <Diary key={diary.id} {...diary} />;
      })}
    </div>
  );
}

export default DiariesList;