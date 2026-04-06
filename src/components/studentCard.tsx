import React from 'react';
import { View, Text } from 'react-native';

interface StudentCardProps {
  name: string;
  grade: number;
  isEnrolled: boolean;
}

const StudentCard = (props: StudentCardProps) => {
  return (
    <View style={{ borderWidth: 1, borderColor: '#ccc', padding: 16, margin: 8, borderRadius: 8 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{props.name}</Text>
      <Text style={{ fontSize: 16 }}>Grade: {props.grade}</Text>
      {props.isEnrolled && (
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: 'green', marginTop: 8 }} />
      )}
    </View>
  );
};

export default StudentCard;