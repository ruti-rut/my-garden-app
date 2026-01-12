import './App.css'
import Flower from './Flower';

export default function App() {
const flowersList = [
    { id: 1, name: "צבעוני", petalsColor: "orange", centerColor: "yellow" },
    { id: 2, name: "איריס", petalsColor: "purple", centerColor: "white" },
    { id: 3, name: "ליליה", petalsColor: "white", centerColor: "gold" },
    { id: 4, name: "חרצית", petalsColor: "yellow" },
    { id: 5, name: "שושן" } 
  ];
  return(
    <div style={{ padding: '20px', direction: 'rtl' }}>
      <h1>הגינה שלי</h1>

      {/* חלק ג': מופעים בודדים לבדיקת ברירת מחדל */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <Flower name="רקפת" petalsColor="pink" /> {/* שם וצבע עלי כותרת */}
        <Flower name="נרקיס" centerColor="orange" /> {/* שם וצבע מרכזי */}
        <Flower name="מרגנית" /> {/* שם בלבד */}
      </div>

      <hr />

      {/* חלק ד': הצגת רשימה מתוך מערך */}
      <h2>רשימת המלאי (מערך):</h2>
      <div style={{ display: 'flex', wrap: 'wrap', gap: '15px' }}>
        {flowersList.map((flower) => (
          <Flower 
            key={flower.id} 
            name={flower.name}
            petalsColor={flower.petalsColor}
            centerColor={flower.centerColor}
          />
        ))}
      </div>
    </div>
  );
  
}

