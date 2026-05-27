'use client'
import Title from '@/components/title/Title';
import React, { useState } from 'react';
import ArrowIconPrimary from '../../../../public/assets/icons/trustedProfessionals/ArrowIconPrimary';
import ArrowIconWhite from '../../../../public/assets/icons/trustedProfessionals/ArrowIconWhite';
import DropArrow from '../../../../public/assets/icons/buyability/DropArrow';
import InputField from '@/components/affordability/InputField';
import InputFieldRate from '@/components/affordability/InputFieldRate';
import CircleIcon from '../../../../public/assets/icons/handpicked-card/CircleIcon';
import Circlebase from '../../../../public/assets/icons/affordability/Circlebase';
import WearningIcon from '../../../../public/assets/icons/affordability/WearningIcon';
import DataRow from '@/components/affordability/DataRow';
import SelectField from '@/components/affordability/SelectField';

const YourAffordability = () => {

const [inputs, setInputs] = useState({
    annualIncome: 160000,
    monthlyDebt: 1500,
    downPayment: 50000,
    interestRate: 5.5,
    location:'Florida',
    creditScore:'720 & Above'
});

const [results, setResults] =useState({
    loanAmount: 620000,
    monthlyPayment: 2980,
    dti:33,
    score:82
});

const handleInputChange= (field, value)=>{
    const cleanValue = value.toString().replace(/,/g, '');
       
  if (cleanValue === "") {
            setInputs(prev => ({ ...prev, [field]: "" }));
            return;
        }

        const numericValue = parseFloat(cleanValue);
        
        setInputs(prev => ({
            ...prev,
            [field]: isNaN(numericValue) ? 0 : numericValue
        }));
}

const calculateBuyability = ()=>{
    const income = Number(inputs.annualIncome) || 0;
        const debt = Number(inputs.monthlyDebt) || 0;
        const rate = Number(inputs.interestRate) || 0;
        const down = Number(inputs.downPayment) || 0;


const monthlyIncome = income / 12;
        const monthlyRate = (rate / 100) / 12;
        const numberOfPayments = 30 * 12;


    const homePrice = 670000; 
    const loanAmount = homePrice - down;


    let monthlyMortgage = 0;
        if (monthlyRate > 0) {
            monthlyMortgage = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                             (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
        } else {
            monthlyMortgage = loanAmount / numberOfPayments;
        }

     const totalMonthlyDebt = debt + monthlyMortgage;
        const dti = (totalMonthlyDebt / monthlyIncome) * 100;

        let score = Math.max(0, Math.min(100, 110 - dti));

        setResults({
            loanAmount: loanAmount,
            monthlyPayment: Math.round(monthlyMortgage),
            dti: Math.round(dti),
            score: Math.round(score)
        });
        
}
    return (
        <section className='trusted-professionals-container w-full max-w-[1720px] mx-auto px-4 py-10'>
            {/* Header Section */}
            <div className="flex justify-between items-end mb-10">
                <div className="title">
                    <Title>Your Home <br/>Affordability Insights</Title>
                </div>
                
                <div className="flex gap-3">
                    <button className="w-[60px] h-[60px] border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                        <ArrowIconPrimary />
                    </button>
                    <button className="w-[60px] h-[60px] bg-primary rounded-full flex items-center justify-center hover:opacity-90 transition-colors">
                        <ArrowIconWhite />
                    </button>
                </div>
            </div>

   
            <div className="w-full h-auto flex justify-center items-center gap-[30px]">
                
              
                <div className="w-[553px] h-full bg-base-400 border-[1px] border-base-200 rounded-[20px] p-[30px]  ">
                    <h3 className="text-[36px] font-bold leading-[100%] tracking-[-2%] text-base-300 mb-5">Buyability</h3>

                    <div className="vertical-divider w-[493px] h-px bg-base-200 mb-5"></div>
                    
                    <div className="space-y-5">
                      
                        <InputField  type='text'
                         label="Annual income"
                          value={inputs.annualIncome} 
                            onChange={(e) => handleInputChange('annualIncome', e.target.value)} 
                          suffix="/Year" />
                        <InputField label="Monthly debt" 
                       value={inputs.monthlyDebt} 
                     onChange={(e) => handleInputChange('monthlyDebt', e.target.value)}
                        suffix="/Month" />
                        
                        <div className="flex justify-between items-center gap-5">
                            <SelectField label="Location" value={inputs.location} />
                            <SelectField label="Credit Score" value={inputs.creditScore} />
                        </div>

                        <div className="flex justify-between items-center gap-5">
                            <InputField label="Down Payment"
                             value={inputs.downPayment} 
                                onChange={(e) => handleInputChange('downPayment', e.target.value)} />
                            <InputFieldRate label="Interest Rate (%)" 
                           value={inputs.interestRate} 
                                onChange={(e) => handleInputChange('interestRate', e.target.value)}
                            /> 
                        </div>
                    </div>

                    <button onClick={calculateBuyability} className="w-full bg-primary text-base-100 font-bold text-[18px] leading-[109%] tracking-[-1%] py-5 px-10 rounded-[34px] mt-5 ">
                        
                        Calculate my Buyability
                    </button>
                </div>

              
                <div className="w-[1137px] h-full bg-base-400 border-[1px] border-base-200 rounded-[20px] py-[30px] px-[50px] ">
                         <h3 className="text-[36px] font-bold leading-[100%] tracking-[-2%] text-base-300">Your  BuyAbility</h3>

                    <div className="vertical-divider w-[1037px] h-px bg-base-200 my-5"></div>
                    
                    <div className=" w-[646px] h-auto flex justify-between items-start gap-[33px]">


                      <div className="left-side w-[358px] h-[full]  flex flex-col justify-start items-start">


                          <div className="relative w-full h-[320px] flex items-center justify-center my-[30px]">
                            
                                <Circlebase/>
                               
                            
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-accent text-[22px] leading-[100%] tracking-[-2%] font-bold mb-[4px]">Buyability Score:</span>
                                <span className="text-[60px] leading-[120%] tracking-[-2%] font-bold text-accent">{results.score}%</span>
                            </div>


                        </div>

                         <div className="mt-[24px] bg-[#E6F0FF] w-full h-[60px] px-[15px] py-[10px] rounded-[12px]  border-[1px] border-[#0066FF80] flex items-center justify-center gap-[10px] text-sm">
                            <WearningIcon width={18} height={18}/>
                            Your Buyability Score is above average for buyers in this area.
                        </div>
                      </div>

                      

                      <div className="right-side w-[646px] h-auto flex flex-col justify-start items-start">

                             <div className="flex-1 w-full h-[318px] rounded-[20px] px-6 py-[30px] border-[1px] border-base-200 bg-base-100 my-[30px]">
                            <DataRow label="Estimated Loan Amount:" value={`$${results.loanAmount.toLocaleString()}`} />
                            <DataRow label="Estimated Monthly Payment:" value={`$${results.monthlyPayment.toLocaleString()}`} />
                            <DataRow label="Debt-to-Income Ratio:" value={`${results.dti}%`} />
                            <DataRow label="Down Payment:" value={`$${inputs.downPayment.toLocaleString()} (${((inputs.downPayment / (results.loanAmount + inputs.downPayment)) * 100).toFixed(0)}%)`} />
                            <DataRow label="Loan Term:" value="30 Years" />
                            <DataRow label="Interest Rate:" value={`${inputs.interestRate}%`} />
                        </div>

                          <div className="flex w-full h-[60px] gap-[10px] mt-[28px]">
                            <button className="w-1/2 h-full bg-primary text-base-100 px-10 py-5 rounded-[34px] text-[18px] leading-[109%] tracking-[-1%] font-bold">Get Pre-Approved</button>
                            <button className="w-1/2 border-[1px] border-base-200 w-[318px] h-full bg-base-100 text-primary px-10 py-5 rounded-[34px] text-[18px] leading-[109%] tracking-[-1%] font-bold">View Affordable Homes</button>
                        </div>
                 

                      </div>
                   
                    </div>





               
                       
                      
                </div>
            </div>
        </section>
    );
};




export default YourAffordability;