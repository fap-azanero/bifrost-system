import org.mindrot.jbcrypt.BCrypt;

public class PasswordFix {
    public static void main(String[] args) {
        String hash = BCrypt.hashpw("admin123", BCrypt.gensalt());
        System.out.println("HASH_GENERATED: " + hash);
    }
}
