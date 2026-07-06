public class Main {

    public static void linearSearch(Product products[], int id) {

        boolean found = false;

        for(int i = 0; i < products.length; i++) {

            if(products[i].productId == id) {

                System.out.println("Product Found Using Linear Search");
                products[i].display();
                found = true;
                break;
            }

        }

        if(found == false) {
            System.out.println("Product Not Found");
        }

    }

    public static void binarySearch(Product products[], int id) {

        int low = 0;
        int high = products.length - 1;

        while(low <= high) {

            int mid = (low + high) / 2;

            if(products[mid].productId == id) {

                System.out.println("Product Found Using Binary Search");
                products[mid].display();
                return;

            }

            else if(products[mid].productId < id) {

                low = mid + 1;

            }

            else {

                high = mid - 1;

            }

        }

        System.out.println("Product Not Found");

    }

    public static void main(String[] args) {

        Product products[] = {

                new Product(101,"Laptop","Electronics"),
                new Product(102,"Phone","Electronics"),
                new Product(103,"Shoes","Fashion"),
                new Product(104,"Watch","Accessories"),
                new Product(105,"Book","Education")

        };

        System.out.println("Linear Search");
        linearSearch(products,104);

        System.out.println();

        System.out.println("Binary Search");
        binarySearch(products,104);

    }

}