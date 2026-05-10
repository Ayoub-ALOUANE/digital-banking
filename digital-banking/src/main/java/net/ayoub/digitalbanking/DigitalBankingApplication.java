package net.ayoub.digitalbanking;

import net.ayoub.digitalbanking.dtos.BankAccountDTO;
import net.ayoub.digitalbanking.dtos.CurrentBankAccountDTO;
import net.ayoub.digitalbanking.dtos.CustomerDTO;
import net.ayoub.digitalbanking.dtos.SavingBankAccountDTO;
import net.ayoub.digitalbanking.entities.AppRole;
import net.ayoub.digitalbanking.entities.AppUser;
import net.ayoub.digitalbanking.exceptions.CustomerNotFoundException;
import net.ayoub.digitalbanking.repositories.AppRoleRepository;
import net.ayoub.digitalbanking.repositories.AppUserRepository;
import net.ayoub.digitalbanking.services.BankAccountService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import java.util.stream.Stream;

@SpringBootApplication
public class DigitalBankingApplication {

    public static void main(String[] args) {
        SpringApplication.run(DigitalBankingApplication.class, args);
    }

    @Bean
    CommandLineRunner commandLineRunner(BankAccountService bankAccountService,
                                        AppUserRepository appUserRepository,
                                        AppRoleRepository appRoleRepository,
                                        PasswordEncoder passwordEncoder){
        return args -> {
            // Security Users Seed
            AppRole roleAdmin = new AppRole(null, "ADMIN");
            AppRole roleUser = new AppRole(null, "USER");
            appRoleRepository.save(roleAdmin);
            appRoleRepository.save(roleUser);

            AppUser admin = new AppUser(null, "admin", passwordEncoder.encode("1234"), new java.util.ArrayList<>());
            admin.getRoles().add(roleAdmin);
            admin.getRoles().add(roleUser);
            appUserRepository.save(admin);

            AppUser user = new AppUser(null, "user", passwordEncoder.encode("1234"), new java.util.ArrayList<>());
            user.getRoles().add(roleUser);
            appUserRepository.save(user);

            // Customers Seed
            Stream.of("Hassan", "Imane", "Mohamed").forEach(name -> {
                CustomerDTO customer = new CustomerDTO();
                customer.setName(name);
                customer.setEmail(name.toLowerCase() + "@gmail.com");
                bankAccountService.saveCustomer(customer);
            });

            bankAccountService.listCustomers().forEach(customer -> {
                try {
                    bankAccountService.saveCurrentBankAccount(Math.random() * 90000, 9000, customer.getId());
                    bankAccountService.saveSavingBankAccount(Math.random() * 120000, 5.5, customer.getId());

                } catch (CustomerNotFoundException e) {
                    e.printStackTrace();
                }
            });

            List<BankAccountDTO> bankAccounts = bankAccountService.bankAccountList();
            for (BankAccountDTO bankAccount : bankAccounts) {
                for (int i = 0; i < 10; i++) {
                    String accountId;
                    if (bankAccount instanceof SavingBankAccountDTO) {
                        accountId = ((SavingBankAccountDTO) bankAccount).getId();
                    } else {
                        accountId = ((CurrentBankAccountDTO) bankAccount).getId();
                    }
                    bankAccountService.credit(accountId, 10000 + Math.random() * 120000, "Credit");
                    bankAccountService.debit(accountId, 1000 + Math.random() * 9000, "Debit");
                }
            }
        };
    }
}
