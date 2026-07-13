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
        }
        System.out.println(res);
    }
}
