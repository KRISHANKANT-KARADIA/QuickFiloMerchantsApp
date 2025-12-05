import React, { useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './Application/components/SplashScreen';
import OnboardingScreen from './Application/components/OnboardingScreen';
import BottomNavigator from './Application/navigation/BottomNavigator';
import Login from './Application/screen/Login';
import Otp from './Application/screen/Otp';
import { withHeader } from './Application/components/CustomHeader';
import EditBank from './Application/screen/EditBank';
import GrievanceOfficer from './Application/screen/GrievanceOfficers';
import ComplainBox from './Application/screen/ComplainBox';
import VendorSupport from './Application/screen/VendorSupport';
import PrivacyPolicy from './Application/screen/PrivacyPolicy';
import BusinessCategory from './Application/screen/BusinessCategory';
import TermsConditions from './Application/screen/TermsConditions';
import EmiCalculator from './Application/screen/EmiCalculator';
import WalletSummary from './Application/screen/WalletSummary';

import BusinessKYC from './Application/screen/KYC/BusinessKYC';
import VendorBankDetails from './Application/screen/KYC/VendorBankDetails';
import ExecutiveDetails from './Application/screen/KYC/ExecutiveDetails';
import KYCDocuments from './Application/screen/KYC/KYCDocuments';
import OtherDocuments from './Application/screen/KYC/OtherDocuments';
import Faq from './Application/screen/Faq';
import OrderDashboard from './Application/screen/OrderDashboard';
import PandingOrderScreen from './Application/screen/PandingOrderScreen'
import DocumentVerificationScreen from './Application/screen/DocumentVerificationScreen'
import CallVerificationScreen from './Application/screen/CallVerificationScreen'
import VerifiedOrderScreen from './Application/screen/VerifiedOrderScreen'
import HoldOrderScreen from './Application/screen/HoldOrderScreen'
import CancelledOrderScreen from './Application/screen/CancelledOrderScreen'
import HoldOrderReasonScreen from './Application/screen/HoldOrderReasonScreen'
import UpdateBusinessCategory from './Application/screen/UpdateBusinessCategory'
import PriceDetailsScreen from './Application/screen/PriceDetailsScreen'
import LoanDetails from './Application/screen/LoanDetails'
import IMEScreen from './Application/screen/IMEScreen'
import CompleteOrderScreen from './Application/screen/CompleteOrderScreen'
import CibilPending from './Application/screen/CibilPending';
import FIStatus from './Application/screen/FIStatus';
import Blocked from './Application/screen/Blocked';
import Toast from 'react-native-toast-message';
const Stack = createNativeStackNavigator();

const App = () => {
    const [showSplashScreen] = useState(true);


    return (

        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {showSplashScreen && (
                    <Stack.Screen name="SplashScreen" component={SplashScreen} />
                )}
                <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="Otp" component={Otp} />


                {/* kyc */}
                <Stack.Screen name="BusinessKYC" component={BusinessKYC} />
                <Stack.Screen name='VendorBankDetails' component={VendorBankDetails} />
                <Stack.Screen name='ExecutiveDetails' component={ExecutiveDetails} />
                <Stack.Screen name='KYCDocuments' component={KYCDocuments} />
                <Stack.Screen name='OtherDocuments' component={OtherDocuments} />





                <Stack.Screen name="BottomTabs" component={BottomNavigator} />


                {/* screen */}
                <Stack.Screen name="OrderDashboard" component={OrderDashboard} options={{ headerShown: false }} />
                <Stack.Screen name="WalletSummary" component={WalletSummary} />
                <Stack.Screen name="EmiCalculator" component={EmiCalculator} />
                <Stack.Screen name="VendorSupport" component={VendorSupport} />

                <Stack.Screen name="PandingOrderScreen" component={PandingOrderScreen} />
                <Stack.Screen name="DocumentVerificationScreen" component={DocumentVerificationScreen} />

                <Stack.Screen name="CallVerificationScreen" component={CallVerificationScreen} />

                <Stack.Screen name="VerifiedOrderScreen" component={VerifiedOrderScreen} />

                <Stack.Screen name="HoldOrderScreen" component={HoldOrderScreen} />
                <Stack.Screen name="CancelledOrderScreen" component={CancelledOrderScreen} />
                <Stack.Screen name="HoldOrderReasonScreen" component={HoldOrderReasonScreen} />
                <Stack.Screen name="CompleteOrderScreen" component={CompleteOrderScreen} />


                <Stack.Screen name="PriceDetailsScreen" component={withHeader(PriceDetailsScreen, 'Price Reason')} />

                <Stack.Screen name="LoanDetails" component={LoanDetails} />

                <Stack.Screen name="IMEScreen" component={IMEScreen} />




                <Stack.Screen name="EditBank" component={withHeader(EditBank, 'Edit Bank')} />
                <Stack.Screen name="GrievanceOfficers" component={withHeader(GrievanceOfficer, 'Grievance Officers')} />
                <Stack.Screen name="ComplainBox" component={withHeader(ComplainBox, 'Complain Box')} />
                <Stack.Screen name="PrivacyPolicy" component={withHeader(PrivacyPolicy, 'Privacy Policy')} />
                <Stack.Screen name="TermsConditions" component={withHeader(TermsConditions, 'Terms & Conditions')} />
                <Stack.Screen name="Faq" component={withHeader(Faq, 'FAQ')} />
                <Stack.Screen name="BusinessCategory" component={BusinessCategory} />
                <Stack.Screen name="UpdateBusinessCategory" component={UpdateBusinessCategory} />
                <Stack.Screen name="CibilPending" component={CibilPending} />
                <Stack.Screen name="FIStatus" component={FIStatus} />
                <Stack.Screen name="Blocked" component={Blocked} />


            </Stack.Navigator>
            <Toast />
        </NavigationContainer>
    )
}

export default App
