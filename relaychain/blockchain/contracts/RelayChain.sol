// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title RelayChain
 * @notice Tamper-proof humanitarian relief record verification on-chain.
 *         Only data hashes are stored — raw data stays off-chain.
 */
contract RelayChain {
    address public owner;
    mapping(address => bool) public authorizedVerifiers;

    struct Record {
        string dataHash;
        address submittedBy;
        uint256 timestamp;
        bool verified;
        bool rejected;
    }

    mapping(uint256 => Record) public records;
    uint256 public recordCount;
    uint256[] public verifiedRecordIds;

    // ── Events ──────────────────────────────────────────────────────
    event RecordSubmitted(
        uint256 indexed id,
        string dataHash,
        address indexed submittedBy,
        uint256 timestamp
    );

    event RecordVerified(uint256 indexed id, address indexed verifier);
    event RecordRejected(uint256 indexed id, address indexed rejector);

    // ── Modifiers ───────────────────────────────────────────────────
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    modifier onlyAuthorized() {
        require(
            authorizedVerifiers[msg.sender] || msg.sender == owner,
            "Not authorized"
        );
        _;
    }

    // ── Constructor ─────────────────────────────────────────────────
    constructor() {
        owner = msg.sender;
    }

    // ── Authorizer management ───────────────────────────────────────
    function addAuthorized(address _user) external onlyOwner {
        authorizedVerifiers[_user] = true;
    }

    function removeAuthorized(address _user) external onlyOwner {
        authorizedVerifiers[_user] = false;
    }

    // ── Core functions ──────────────────────────────────────────────
    function submitRecord(uint256 _id, string memory _dataHash) public {
        records[_id] = Record({
            dataHash: _dataHash,
            submittedBy: msg.sender,
            timestamp: block.timestamp,
            verified: false,
            rejected: false
        });
        recordCount++;
        emit RecordSubmitted(_id, _dataHash, msg.sender, block.timestamp);
    }

    function verifyRecord(uint256 _id) external onlyAuthorized {
        Record storage r = records[_id];
        require(bytes(r.dataHash).length > 0, "Record does not exist");
        require(!r.verified, "Already verified");
        require(!r.rejected, "Record was rejected");
        r.verified = true;
        verifiedRecordIds.push(_id);
        emit RecordVerified(_id, msg.sender);
    }

    function rejectRecord(uint256 _id) external onlyAuthorized {
        Record storage r = records[_id];
        require(bytes(r.dataHash).length > 0, "Record does not exist");
        require(!r.verified, "Already verified, cannot reject");
        r.rejected = true;
        emit RecordRejected(_id, msg.sender);
    }

    // ── View functions ──────────────────────────────────────────────
    function getRecord(uint256 _id) public view returns (Record memory) {
        return records[_id];
    }

    function getVerifiedIds() public view returns (uint256[] memory) {
        return verifiedRecordIds;
    }

    function isVerified(uint256 _id) public view returns (bool) {
        return records[_id].verified;
    }
}
