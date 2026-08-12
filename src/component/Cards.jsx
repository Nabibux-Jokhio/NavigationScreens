import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Images from '../assets/images/Images';

const Cards = ({ data }) => {
  console.log(data);
  return (
    <View style={styles.card} key={data.id}>
      <View style={styles.productImgWrapper}>
        <Image style={styles.productImg} source={{uri:data.image}} />
      </View>
      <View style={styles.cardInfoWrapper}>
        <Text style={styles.productTitle}>{data.name}</Text>
        <Text style={styles.productConpany}>{data.company}</Text>
        <Text style={styles.productPrice}>Rs:{data.price}</Text>
      </View>
    </View>
  );
};

export default Cards;

const styles = StyleSheet.create({
  card: {
    width: '48%',
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 3,
    shadowRadius: 3,
    elevation: 4,
  },
  productImgWrapper: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
  productImg: {
    width: '100%',
    height: 150,
  },
  cardInfoWrapper: {
    alignItems: 'center',
    marginTop: 20,
    gap: 5,
  },
  productTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  productConpany: {
    fontSize: 16,
    color: '#9fa4b4',
  },
  productPrice: {
    fontSize: 20,
    fontWeight: '600',
  },
});
