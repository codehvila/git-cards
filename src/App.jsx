import { useState, Fragment } from "react";
import logo from "./logo.svg";
import "./App.css";

import Card from "./components/card/Card";
import Popup from "./components/popup/Popup";
import Command from "./components/command/Command";
import Sentence from "./components/sentence/Sentence";

import { cardGitList, cardBashList } from "./data/data";

function App() {
  const setFontSize = (fontSize) => {
    const objectFontSize = { small: "12px", normal: "16px", big: "20px" };
    const htmlElement = document.querySelector("html");
    htmlElement.style.setProperty(
      "--rootfontsize",
      `${objectFontSize[fontSize]}`,
    );
  };

  const [notification, setNotification] = useState(null);
  const [cardFilter, setCardFilter] = useState(null);
  let cardsFiltered = [];

  const correctCardObject = { git: cardGitList, bash: cardBashList };

  const cardObjectToCardList = (cardsObject) => {
    const cardList = [];
    const cardsTypes = Object.keys(cardsObject);
    cardsTypes.map((cardType) => {
      const cardTitles = Object.keys(cardsObject[cardType]);
      cardTitles.map((cardTitle) => {
        const sentences = cardsObject[cardType][cardTitle];
        cardList.push({ type: cardType, title: cardTitle, sentences });
        return null;
      });
      return null;
    });
    return cardList;
  };

  const cardList = cardObjectToCardList(correctCardObject);
  const uniqueCardTypeList = cardList.reduce((types, card) => {
    if (!types.includes(card.type)) types.push(card.type);
    return types;
  }, []);

  if (cardFilter !== null) {
    cardsFiltered = cardList.filter((card) => card.type === cardFilter);
  } else {
    cardsFiltered = cardList;
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
      <div className="App-content">
        <div className="notification">
          {notification && <Popup setNotification={setNotification} notification={notification} />}
        </div>
        <div className="rootfontsize">
          <div>
            <span
              data-testid="rootfontsizesmall"
              onClick={() => setFontSize("small")}
              style={{ fontSize: "14px", cursor: "pointer" }}
            >
              A
            </span>
            <span style={{ color: "grey" }}>{" | "}</span>
            <span
              data-testid="rootfontsizenormal"
              onClick={() => setFontSize("normal")}
              style={{ fontSize: "18px", cursor: "pointer" }}
            >
              A
            </span>
            <span style={{ color: "grey" }}>{" | "}</span>
            <span
              data-testid="rootfontsizebig"
              onClick={() => setFontSize("big")}
              style={{ fontSize: "22px", cursor: "pointer" }}
            >
              A
            </span>
          </div>
        </div>

        <Fragment>
          <span key={`all-cards`} style={{ fontWeight: "bolder" }}>
            <button onClick={() => setCardFilter(null)}>All cards</button>
            &nbsp;
          </span>
          {uniqueCardTypeList &&
            uniqueCardTypeList.map((cardType) => (
              <span key={`${cardType}-cards`} style={{ fontWeight: "bolder" }}>
                <button onClick={() => setCardFilter(cardType)}>
                  {cardType}
                </button>
                &nbsp;
              </span>
            ))}
        </Fragment>
        <div className="cards-container">
          {cardsFiltered &&
            cardsFiltered.map((card) => (
              <Fragment key={`${card.type}+${card.title}`}>
                <Card title={card.title} type={card.type}>
                  <Command>
                    {card.sentences.map((sentence, index) => (
                      <Fragment key={`${index}-${sentence}`}>
                        <Sentence setNotification={setNotification}>
                          {sentence}
                        </Sentence>
                      </Fragment>
                    ))}
                  </Command>
                </Card>
              </Fragment>
            ))}
        </div>
      </div>
    </div>
  );
}

export default App;
