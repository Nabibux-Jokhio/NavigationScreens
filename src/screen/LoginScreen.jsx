import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Images from '../assets/images/Images';
import Icon from 'react-native-vector-icons/MaterialIcons';
const LoginScreen = ({ navigation }) => {
  const [hidePassword, setHidePassword] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.headingWrapper}>
        <Text style={styles.heading}>Sign In Account</Text>
        <Text style={styles.subHeading}>
          Please sign in with registered account
        </Text>
      </View>
      <View style={styles.emailWrapper}>
        <Text style={styles.emailHeading}>Email or Phone Number</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Enter your email or phone number"
            placeholderTextColor={'#9fa4b4'}
          />
        </View>
      </View>
      <View style={styles.passwordWrapper}>
        <Text style={styles.passwordHeading}>Password</Text>
        <View style={styles.inputPasswordWrapper}>
          <TextInput
            style={styles.inputPassword}
            placeholder="Enter the password"
            placeholderTextColor={'#9fa4b4'}
            secureTextEntry={hidePassword}
          />
          <Icon
            name={hidePassword ? 'visibility' : 'visibility-off'}
            onPress={() => setHidePassword(!hidePassword)}
            style={styles.passwordIcon}
          />
        </View>
      </View>
      <View style={styles.forgotPasswordView}>
        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
      </View>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Home')}
        style={styles.signinBtn}
      >
        <Text style={styles.signinText}>Sign In</Text>
      </TouchableOpacity>
      <View style={styles.otherMethodWrapper}>
        <Text style={styles.otherMethodText}>Or using ither method</Text>
      </View>
      <TouchableOpacity activeOpacity={0.8} style={styles.otherMethodBtn}>
        <Image source={Images.googleIcon} style={styles.icon} />
        <Text style={styles.otherMethedBtnText}>Sign In with Google</Text>
      </TouchableOpacity>
      <TouchableOpacity activeOpacity={0.8} style={styles.otherMethodBtn}>
        <Image style={styles.icon} source={Images.facebookIcon} />
        <Text style={styles.otherMethedBtnText}>Sign In with Facebook</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    paddingHorizontal: 20,
  },
  headingWrapper: {
    marginBottom: 40,
    gap: 10,
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
  },
  subHeading: {
    fontSize: 17,
    color: '#9fa4b4',
  },
  emailWrapper: {
    gap: 10,
    marginBottom: 30,
  },
  emailHeading: {
    fontSize: 20,
    fontWeight: '500',
  },
  inputWrapper: {
    backgroundColor: '#dcdce2',
    borderRadius: 10,
    paddingVertical: 5,
  },
  input: {
    fontSize: 16,
    paddingHorizontal: 10,
    color: '#000',
    // paddingVertical:10,
  },
  passwordWrapper: {
    gap: 10,
    marginBottom: 10,
  },

  passwordHeading: {
    fontSize: 20,
    fontWeight: '500',
  },
  inputPasswordWrapper: {
    backgroundColor: '#dcdce2',
    borderRadius: 10,
    paddingVertical: 5,
    position: 'relative',
  },
  passwordIcon: {
    position: 'absolute',
    right: 15,
    top: 15,
    fontSize: 22,
    color: '#9fa4b4',
  },
  inputPassword: {
    fontSize: 16,
    paddingHorizontal: 10,
    color: '#000',
    // paddingVertical:10,
  },
  forgotPasswordView: {
    alignItems: 'flex-end',
  },
  forgotPasswordText: {
    fontSize: 16,
    color: '#514eb7',
  },
  signinBtn: {
    marginTop: 30,
    alignItems: 'center',
    backgroundColor: '#514eb7',
    padding: 15,
    borderRadius: 30,
  },
  signinText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '500',
  },
  otherMethodWrapper: {
    marginVertical: 20,
    alignItems: 'center',
  },
  otherMethodText: {
    fontSize: 16,
    color: '#9fa4b4',
  },

  otherMethodBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 15,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#dcdee2',
    marginBottom: 15,
  },
  icon: {
    width: 20,
    height: 20,
  },
  otherMethedBtnText: {
    fontSize: 18,
    fontWeight: '500',
  },
});
