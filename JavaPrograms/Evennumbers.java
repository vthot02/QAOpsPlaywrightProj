package JavaPrograms;
import java.util.ArrayList;
import java.util.List;


public class Evennumbers {
    public static void main(String[] args) {
        int[] numb = {12,13,14,15,16,17,18,19,20};
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < numb.length; i++) {
            if (numb[i] % 2 == 0) {
                res.add(numb[i]);
            }
            //Adding comment below to verify git status
        }
        System.out.println(res);
    }

    //Adding comment below to verify git status
//     public static void evenNumbe()
//     {
//     int [] x={2,5,67,36,19,10,34,28};
//     for(int i=0;i<=x.length-1;i++)
//     {
//         if(x[i]%2==0)
        
//             System.out.println(x[i]);
        
//     }
// }
}