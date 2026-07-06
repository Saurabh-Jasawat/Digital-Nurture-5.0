public class Main {

    public static double futureValue(double amount,double growthRate,int years) {

        if(years == 0) {
            return amount;
        }

        return futureValue(amount,growthRate,years - 1) * (1 + growthRate);

    }

    public static void main(String[] args) {

        double presentValue = 10000;

        double growthRate = 0.10;

        int years = 5;

        double result = futureValue(presentValue,growthRate,years);

        System.out.println("Future Value = " + result);

    }

}