import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Images from '../assets/images/Images';
import Card from '../component/Cards';
import shoppingItems from '../utils';
const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.personalInfoWraper}>
          <View style={styles.profileImgWrapper}>
            <Image style={styles.profileImg} source={Images.profileImg} />
          </View>
          <View style={styles.personalInfo}>
            <Text style={styles.title}>Hi,Nabi Bux </Text>
            <Text style={styles.titlePara}>let's go shopping</Text>
          </View>
        </View>
        <View style={styles.optionsWrapper}>
          <Icon name="search" style={styles.Icon} />
          <Icon name="notifications" style={styles.Icon} />
        </View>
      </View>
      <View style={styles.headingWrapper}>
        <Text style={styles.headingText}>New Arrivals</Text>
        <Text style={styles.seeAllBtn}>See All</Text>
      </View>
      <ScrollView  >
        <View style={styles.cardWrapper}>
          {shoppingItems.map((items) => (
            <Card data={items} key={items.id}  />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  header: {
    // backgroundColor: 'red',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  personalInfoWraper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  profileImgWrapper: {
    borderRadius: '50%',
    overflow: 'hidden',
  },
  profileImg: {
    width: 60,
    height: 60,
  },
  personalInfo: {
    gap: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  titlePara: {
    color: '#9fa4b4',
  },
  optionsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  Icon: {
    fontSize: 30,
  },
  headingWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  headingText: {
    fontSize: 20,
    fontWeight: '800',
  },
  seeAllBtn:{
    color:"#514eb7"
  },
  cardWrapper: {
    // width:"100%",
    flexDirection:'row',
    flexWrap:"wrap",
    gap:10,
  },
});
