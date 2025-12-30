import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const QUESTIONS = [
  {
    id: 1,
    question: 'What is your favourite song',
    options: [
      'perfect',
      'alone',
      'love me',
      'before you go',
    ],
    correctIndex: 0,
  },
  {
    id: 2,
    question: 'what your favourite animal',
    options: ['dog', 'cat', 'horse', 'elephant' ],
    correctIndex: 2,
  },
];


export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];

  useEffect(() => {
    if (showResult) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleNext = () => {
    if (selectedOption === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }

    if (currentIndex + 1 < QUESTIONS.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setTimeLeft(60);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <View style={styles.container}>
        <Text style={styles.result}>Quiz Completed</Text>
        <Text style={styles.score}>
          Score: {score} / {QUESTIONS.length}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>Time: {timeLeft}s</Text>

      <Text style={styles.question}>
        {currentIndex + 1}. {currentQuestion.question}
      </Text>

      {currentQuestion.options.map((option, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.option,
            selectedOption === index && styles.selectedOption,
          ]}
          onPress={() => setSelectedOption(index)}
          disabled={selectedOption !== null}
        >
          <Text>{option}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.nextBtn}
        onPress={handleNext}
      >
        <Text style={styles.nextText}>
          {currentIndex + 1 === QUESTIONS.length
            ? 'Finish'
            : 'Next'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  timer: {
    fontSize: 18,
    color: 'red',
    alignSelf: 'flex-end',
  },
  question: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  option: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  selectedOption: {
    backgroundColor: '#cce5ff',
  },
  nextBtn: {
    marginTop: 20,
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 8,
  },
  nextText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  result: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  score: {
    fontSize: 20,
  },
});
