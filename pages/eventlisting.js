import React from 'react';
import { getTranslations } from '../redux/actions/translations/index';
import MainHeader from '../components/MainHeader';
import MainBannerEventlisting from '../components/MainBannerEventlisting';
import EventsWorkshop from '../components/EventsWorkshop';
import MainFooter from '../components/MainFooter';

export default function eventlisting({ translateKeys }){
   
    return(
        <>
            <div className='main-wrapper'>
                <MainHeader translateKeys={translateKeys}/>
                <MainBannerEventlisting/>
                <EventsWorkshop/>
                <MainFooter translateKeys={translateKeys} />
            </div>
        </>
    );
}
export async function getServerSideProps() {
    // Fetch data from external API
    const translateKeys = await getTranslations('home-page');
  
    // Pass data to the page via props
    return { props: { translateKeys } };
}