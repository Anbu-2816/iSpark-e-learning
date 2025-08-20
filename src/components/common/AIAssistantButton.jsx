import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";

const AIAssistantButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatBoxRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const appendMessage = (sender, text, img = null) => {
    setMessages((prev) => [...prev, { sender, text, img }]);
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    appendMessage("user", input);
    const userInput = input.toLowerCase();
    setInput("");

    setTimeout(() => {
      if (userInput.includes("cat")) {
        appendMessage("bot", "Here is a cat for you!", "https://placekitten.com/100/100");
      } else if (userInput.includes("dog")) {
        appendMessage("bot", "Here is a dog for you!", "https://placedog.net/100/100");
      } else {
        appendMessage("bot", "I am a chatbot. Ask me a Question?");
      }
    }, 500);
  };

  return (
    <>
      {!isOpen && (
<ButtonWrapper>
  <CircleWrapper onClick={() => setIsOpen(true)} className="p-0 m-0">
    <RoundImageWrapper className="p-0 m-0">
      <RoundImage src="/Chatbot_image.jpg" alt="Assistant" className="w-20 h-20" />
    </RoundImageWrapper>

    <SvgCircle viewBox="0 0 200 200" className="absolute inset-0">
      <defs>
        {/* Gradient definition */}
        <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="10%" stopColor="violet" />
          <stop offset="100%" stopColor="blue" />
        </linearGradient>

        <path
          id="circlePath"
          d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"
        />
      </defs>

      <text fontSize="21" fontWeight="bold" fill="url(#textGradient)">
        <textPath href="#circlePath" startOffset="26%" textAnchor="middle">
          Ask me a Question?
        </textPath>
      </text>
    </SvgCircle>
  </CircleWrapper>
</ButtonWrapper>





      )}

      {isOpen && (
        <ChatContainer>
          <Header>
            <h4>AI Assistant</h4>
            <CancelButton onClick={() => setIsOpen(false)}>✖</CancelButton>
          </Header>

          <ChatBox ref={chatBoxRef}>
            {messages.map((msg, index) => (
              <Message key={index} sender={msg.sender}>
                <Text sender={msg.sender}>{msg.text}</Text>
                {msg.img && <Image src={msg.img} alt="Chatbot" />}
              </Message>
            ))}
          </ChatBox>

          <InputBox>
            <Input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <SendButton onClick={sendMessage}>Send</SendButton>
          </InputBox>
        </ChatContainer>
      )}
    </>
  );
};

// Styled components
const ButtonWrapper = styled.div`
  position: fixed;
  bottom: 10px;
  right: 10px;
  z-index: 9999;
`;

const CircleWrapper = styled.div`
  position: relative;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const RoundImageWrapper = styled.div`
  width: 106px; /* image size + border */
  height: 106px;
  border-radius: 50%;
  padding: 4px; /* border thickness */
  background: linear-gradient(135deg, #8b5cf6, #3b82f6); /* violet to blue */
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

const RoundImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
`;

const SvgCircle = styled.svg`
  position: absolute;
  width: 160px;
  height: 160px;
  transform: rotate(0deg); /* 🔄 rotate if needed */
`;


const CircleButton = styled.button`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  position: relative;
  overflow: hidden;
  border: 3px solid #ff5722; /* Circle border */
  cursor: pointer;
  background: white;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    display: block;
  }
`;

const CircleLabel = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  text-align: center;
  font-size: 12px;
  font-weight: bold;
  color: white;
  transform: translate(-50%, -50%);
  pointer-events: none;

  /* background around label inside the circle */
  background: rgba(0, 0, 0, 0.5);
  padding: 2px 6px;
  border-radius: 12px;
`;


const FloatingButton = styled.button`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #0084ff;
  border: none;
  cursor: pointer;
  overflow: hidden; /* ✅ keeps image circular */
  position: relative;
`;

const Label = styled.div`
  margin-top: 8px; /* ✅ below the circle */
  background: #ff5722;
  color: white;
  font-size: 11px;
  font-weight: bold;
  padding: 4px 10px;
  border-radius: 20px;
  display: inline-block;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
`;


const ChatContainer = styled.div`
  position: fixed;
  bottom: 90px;
  right: 20px;
  width: 350px;
  height: 500px;
  background: #fff;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  z-index: 9999;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background: #0084ff;
  color: white;
  border-radius: 10px 10px 0 0;
`;

const CancelButton = styled.button`
  background: transparent;
  border: none;
  font-size: 18px;
  color: white;
  cursor: pointer;
`;

const ChatBox = styled.div`
  flex: 1;
  padding: 10px;
  overflow-y: auto;
`;

const Message = styled.div`
  display: flex;
  align-items: flex-end;
  margin: 10px 0;
  justify-content: ${(props) =>
    props.sender === "user" ? "flex-end" : "flex-start"};
`;

const Text = styled.p`
  background: ${(props) => (props.sender === "user" ? "#0084ff" : "#e5e5ea")};
  color: ${(props) => (props.sender === "user" ? "#fff" : "#000")};
  padding: 8px 12px;
  border-radius: 15px;
  max-width: 70%;
`;

const Image = styled.img`
  max-width: 80px;
  border-radius: 10px;
  margin-left: 10px;
`;

const InputBox = styled.div`
  display: flex;
  border-top: 1px solid #ddd;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: none;
  outline: none;
`;

const SendButton = styled.button`
  padding: 10px 15px;
  border: none;
  background: #0084ff;
  color: #fff;
  cursor: pointer;
`;

export default AIAssistantButton;
