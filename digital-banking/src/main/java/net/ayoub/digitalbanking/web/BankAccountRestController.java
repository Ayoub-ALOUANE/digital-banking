package net.ayoub.digitalbanking.web;

import lombok.AllArgsConstructor;
import net.ayoub.digitalbanking.dtos.AccountHistoryDTO;
import net.ayoub.digitalbanking.dtos.AccountOperationDTO;
import net.ayoub.digitalbanking.dtos.BankAccountDTO;
import net.ayoub.digitalbanking.exceptions.BalanceNotSufficientException;
import net.ayoub.digitalbanking.exceptions.BankAccountNotFoundException;
import net.ayoub.digitalbanking.services.BankAccountService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@CrossOrigin("*")
@RequestMapping("/accounts")
public class BankAccountRestController {
    private BankAccountService bankAccountService;

    @GetMapping("/{accountId}")
    public BankAccountDTO getBankAccount(@PathVariable String accountId) throws BankAccountNotFoundException {
        return bankAccountService.getBankAccount(accountId);
    }

    @GetMapping
    public List<BankAccountDTO> listAccounts() {
        return bankAccountService.bankAccountList();
    }

    @GetMapping("/{accountId}/operations")
    public List<AccountOperationDTO> getHistory(@PathVariable String accountId) {
        return bankAccountService.accountHistory(accountId);
    }

    @GetMapping("/{accountId}/pageOperations")
    public AccountHistoryDTO getAccountHistory(@PathVariable String accountId,
                                               @RequestParam(name = "page", defaultValue = "0") int page,
                                               @RequestParam(name = "size", defaultValue = "5") int size) throws BankAccountNotFoundException {
        return bankAccountService.getAccountHistory(accountId, page, size);
    }

    @PostMapping("/debit")
    public void debit(@RequestParam String accountId, @RequestParam double amount, @RequestParam String description) throws BankAccountNotFoundException, BalanceNotSufficientException {
        bankAccountService.debit(accountId, amount, description);
    }

    @PostMapping("/credit")
    public void credit(@RequestParam String accountId, @RequestParam double amount, @RequestParam String description) throws BankAccountNotFoundException {
        bankAccountService.credit(accountId, amount, description);
    }

    @PostMapping("/transfer")
    public void transfer(@RequestParam String accountSource, @RequestParam String accountDestination, @RequestParam double amount) throws BankAccountNotFoundException, BalanceNotSufficientException {
        bankAccountService.transfer(accountSource, accountDestination, amount);
    }
}
